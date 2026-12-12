import {PRESENTATION_OVERRIDES} from './effect-overrides.mjs';
import {decodeEffectId} from './effect-id.mjs';
import {EFFECT_CLAUSES,EFFECT_ZONES} from './effect-clauses.mjs';
import {EFFECT_CLAUSES_TCG,PRESENTATION_EXCERPTS_TCG} from './effect-clauses-tcg.mjs';
import {EFFECT_TITLES} from './effect-titles.mjs';
import {PLAIN_ACTIVATIONS,ZERO_TITLES,TITLE_PATCHES} from './effect-zero.mjs'; // M6 JOB E (12 Dec): TITLE_PATCHES = dot's reviewed names, key by key over EFFECT_TITLES; // M6: description-0 names (tools/build-effect-zero.mjs) // r34: clause map + action titles for unmapped deck cards (RELAY-023) // r22: TCG-wording clauses, used only when the shown text is the TCG text
// Exact engine Stringid indices, paired with literal text excerpts in the bundled
// card database. Unknown effects retain their engine label and full card text.
const focus={
 57103969:[/When this card is activated:.*?your hand\./s],
 44146295:[/Once per turn \(Quick Effect\):.*?next turn\./s,/If your opponent makes.*$/s],
 37818794:[/During your Main Phase:.*?original ATK\./s,/Once per turn, when a card or effect.*$/s],
 57566760:[/If this card is Special Summoned:.*?your hand\./s,/If this card attacks and battles,.*$/s],
 35618217:[/Once per turn:.*?this turn\./s,/If this card is sent to the GY.*?your hand\./s,/If this card is banished:.*$/s],
 43527730:[/The equipped monster cannot.*?effects\./s,/During your Main Phase:.*?the hand\./s],
 63288573:[/If this card is Special Summoned:.*?your hand\./s],
 8491308:[/After damage calculation,.*$/s],
 90673288:[/Once per turn, during the End Phase,.*$/s],
 62962630:[/If this card is Normal or Special Summoned:.*?your hand\./s,/If a face-up Fusion Monster.*$/s],
 70534340:[/If this card is Fusion Summoned:.*?banished cards\./s],
 87746184:[/If this card is Fusion Summoned:.*?field, or GY\./s,/Once per turn, during the End Phase,.*$/s],
 80044027:[/Special Summon 1 "Mikanko".*?effects\./s,/then you can Special Summon.*?effects\./s],
 63166095:[/then, if you have 3 or more Spells.*$/s]
};
const labels={
36637374:{zero:'Discard 1 card, then take a Despia monster from your Deck: add it to your hand or Special Summon it in Defense Position. After resolution, only Fusion Monsters can be Special Summoned from your Extra Deck for the rest of this turn.',0:'Discard 1 card, then take a Despia monster from your Deck: add it to your hand or Special Summon it in Defense Position. After resolution, only Fusion Monsters can be Special Summoned from your Extra Deck for the rest of this turn.'},
42141493:{0:'If you control no cards (Quick Effect): you may discard this card to gain these effects for this turn. Draw 1 immediately whenever your opponent Special Summons from their Deck, Extra Deck, or both. At this turn’s End Phase, count the cards your opponent controls and add 6. If you hold more than that many cards, randomly shuffle cards from your hand into your Deck until you hold exactly that many. You may activate only 1 other Mulcharmy monster effect during this turn.'},
50005218:{0:'Excavate and search',2:'GY trigger · Summon a Sky Striker Ace'},
83190280:{0:'Pendulum effect · Revive a Lunalight',1:'Destruction trigger · Revive a Lunalight'},
47705572:{0:'Pendulum effect · Fusion Summon'},
9839945:{0:'Revive a LIGHT monster',1:'Search a LIGHT monster'},
88753594:{0:'GY effect · Boost a Fusion Monster'},
98127546:{0:'On Link Summon · Negate opposing monsters',1:'Quick Effect · Negate a GY summon'}
};
export function effectFocus(code,description,db,context={}){
 const card=db[code];if(!card)return null;
 const text=(card.desc||'').split(/\r?\n\r?\n\* The above text/)[0].trim();
 let index=null,n=0n;try{n=BigInt(description||0);const decoded=decodeEffectId(n);if(decoded.code===(card.alias||code)||decoded.code===code)index=decoded.index}catch{}
 const override=PRESENTATION_OVERRIDES[code+':'+String(n)];if(override?.noEffect)return {text,excerpt:null,mapped:true,noEffect:true,label:override.label,index};
 const official=card.strings?.[index]?.trim();
 const label=override?.label||(index===null?'Full printed effect':labels[code]?.[index]||official||'Active printed effect');
 const key=n===0n?'zero':index,location=context.effectLocation??context.location;
 // M6 (RELAY-599 F1): a Continuous / Field Spell or Trap whose activation resolves nothing says so (offered from hand or S/T zone only).
 if(!override&&n===0n&&PLAIN_ACTIVATIONS[code]&&(location===2||location===8))return {text,excerpt:null,mapped:true,noEffect:true,label:PLAIN_ACTIVATIONS[code],index};
 const tcgOf=t=>t&&text.includes(t)?t:null,overrideExcerpt=override?.excerpt&&!text.includes(override.excerpt)?tcgOf(PRESENTATION_EXCERPTS_TCG[code+':'+String(n)])||matchShownClause(text,override.excerpt)||override.excerpt:override?.excerpt,clause=EFFECT_CLAUSES[code]?.[key]&&!text.includes(EFFECT_CLAUSES[code][key])?tcgOf(EFFECT_CLAUSES_TCG[code]?.[key])||matchShownClause(text,EFFECT_CLAUSES[code][key])||EFFECT_CLAUSES[code][key]:EFFECT_CLAUSES[code]?.[key];
 // r35 (RELAY-026): shared engine descriptions (< 10000) route first as "native:<n>", then raw 0 ("zero"), then the Stringid index.
 // A yes/no prompt chosen during resolution (effectChosen -> focusDescription) has no title of its own; then the
 // activation's own description (context.description) is tried. The containment check below still applies.
 const titleKey=v=>{let m;try{m=BigInt(v??0)}catch{return null}if(m===0n)return 'zero';if(m<10000n)return 'native:'+m;const d=decodeEffectId(m);return d.code===(card.alias||code)||d.code===code?String(d.index):null};
 const titleOf=v=>{const k=titleKey(v);return k===null?null:pickTitle(TITLE_PATCHES[code]?.[k]||EFFECT_TITLES[code]?.[k]||(k==='zero'&&ZERO_TITLES[code]?{variants:ZERO_TITLES[code]}:null),context,location)};
 const mappedExtra=titleOf(n)||(context.description!=null&&String(context.description)!==String(n)?titleOf(context.description):null),extraClause=mappedExtra&&([mappedExtra.clause,mappedExtra.tcgClause].find(c=>c&&text.includes(c))||matchShownClause(text,mappedExtra.clause))||null;
 let excerpt=overrideExcerpt||EFFECT_ZONES[code]?.[key]?.[location]||clause||extraClause||(index!==null?text.match(focus[code]?.[index]||/^(?!)$/)?.[0]?.trim():null);
 // A single non-persistent Spell/Trap activation with a zero description uses
 // its printed text as a whole; it has no indexed clause to invent.
 const whole=index===null&&n===0n&&(card.type&(2|4))&&!(card.type&(131072|262144|524288|16777216))&&(text.match(/\./g)||[]).length<=1;
 if(code===57103969&&n===0n)excerpt=text.match(focus[57103969][0])?.[0];
 const fullExcerpt=excerpt||(whole?text:null);if(context.type==='resolve'&&excerpt){const semicolon=excerpt.indexOf(';'),colon=excerpt.indexOf(':');const split=semicolon>=0?semicolon:colon;if(split>=0&&split<excerpt.length-1)excerpt=excerpt.slice(split+1).trim();}
 // Unmapped native effects get an honest printed-clause preview, with full
 // text still available. Do not claim that a guessed clause is the active one.
 const extra=card.type&(64|8192|8388608|67108864);/* r34 (ChatGPT RELAY-022 #1): a Fusion / Synchro / Xyz / Link monster's first line is its material recipe, never an effect */
 const printed=text.split(/\r?\n/).filter((line,i)=>line.trim()&&!/^".*"\s*\+/.test(line.trim())&&!(extra&&i===0&&!/[:;]/.test(line))).join(' ').trim();
 const preview=printed.match(/^.*?(?:\.(?=\s|$)|$)/s)?.[0]||text;
 const mapped=!!excerpt||!!whole;
 /* r34 hook; r35: the title is used only when the highlighted clause is the mapped clause or a part of it (the
    reviewed EFFECT_CLAUSES / override excerpts often leave out the trailing restriction sentence); never for a clause
    of another effect. noEffect overrides returned above. */
 if(mappedExtra?.title&&extraClause&&fullExcerpt&&extraClause.includes(fullExcerpt))return {fullExcerpt,label:mappedExtra.title,text,excerpt,mapped:true,index,title:mappedExtra.title};
 return {fullExcerpt,label:whole||n===0n&&excerpt?(labels[code]?.zero||(context.type==='resolve'?'Resolving printed effect':'Printed activation effect')):mapped?label:card.name+' · '+(official&&!/Card interaction/i.test(official)?official:'Printed text preview'),text,excerpt:excerpt||(whole?text:preview),mapped,index};
}
// M6 (RELAY-599 F1, 11 Dec): the page shows the TCG wording (text-overrides-tcg.json) while the reviewed clauses quote
// the bundled database wording, so "True Light", "Graceful & Skull Dice", "Dark Time Wizard" and others lost their effect
// name in the response window. Find the same clause in the shown text: the contiguous run of 1-4 sentences / bullet lines
// whose words match the reviewed clause best (Dice score >= 0.8, a unique best). Returns a literal slice of the shown text,
// or null. The effect itself is still chosen by its engine Stringid; this only places the highlight on the shown wording.
const wordsOf=s=>String(s).toLowerCase().replace(/[“”"'’]/g,'').match(/[a-z0-9]+/g)||[];
export function matchShownClause(text,clause){
 if(!text||!clause)return null;if(text.includes(clause))return clause;
 const want=wordsOf(clause);if(want.length<3)return null;
 const units=[];const re=/[^\r\n]*?(?:[.;:](?=\s|$)|$)/g;let m;
 for(const line of text.matchAll(/[^\r\n]+/g)){const base=line.index;re.lastIndex=0;const str=line[0];
  while((m=re.exec(str))&&m.index<str.length){if(!m[0].length){re.lastIndex++;continue}const lead=m[0].match(/^\s*/)[0].length;if(m[0].trim())units.push({start:base+m.index+lead,end:base+m.index+m[0].length})}}
 const bag=a=>{const b=new Map();for(const w of a)b.set(w,(b.get(w)||0)+1);return b},wb=bag(want);
 const spans=[];
 for(let i=0;i<units.length;i++)for(let j=i;j<Math.min(units.length,i+4);j++){
  const a=units[i].start,b=units[j].end,got=wordsOf(text.slice(a,b)),gb=bag(got);let both=0;for(const [w,c] of gb)both+=Math.min(c,wb.get(w)||0);
  spans.push({a,b,score:2*both/(got.length+want.length)});
 }
 spans.sort((x,y)=>y.score-x.score);const best=spans[0],rival=best&&spans.find(x=>x.b<=best.a||x.a>=best.b),second=rival?.score||0;
 // A near-tie with a span elsewhere in the text means the clause is ambiguous there: no highlight rather than a guess.
 return best&&best.score>=0.8&&best.score-second>=0.05?text.slice(best.a,best.b).trim():null;
}
// r35: a context-dependent record (several effects share one description) picks its variant by effect location,
// chain link number or event type; with no matching context there is no title.
function pickTitle(entry,context,location){
 if(!entry?.variants)return entry||null;
 const ok=v=>(!v.loc||v.loc.includes(location))&&(!v.window||v.window===context.window)&&(!v.chain||context.chain>=v.chain[0]&&context.chain<=v.chain[1])&&(!v.types||v.types.includes(context.type));
 return entry.variants.find(ok)||null;
}
export function effectMarkup(effect,escape){
 if(!effect)return '';
 if(effect.excerpt){const at=effect.text.indexOf(effect.excerpt);return `${at>0?`<span class="effect-context">${contextMarkup(effect.text.slice(0,at),effect,escape)}</span>`:''}<mark data-active-clause><strong>${activeMarkup(effect.excerpt,effect,escape)}</strong></mark>${at>=0&&at+effect.excerpt.length<effect.text.length?`<span class="effect-context">${contextMarkup(effect.text.slice(at+effect.excerpt.length),effect,escape)}</span>`:''}`}
 return `<mark class="engine-effect-label">${escape(effect.label)}</mark><span class="effect-fallback">Read the full printed effect</span><p>${escape(effect.text)}</p>`
}

function contextMarkup(text,effect,escape){
 const full=effect.fullExcerpt||'',semi=full.indexOf(';');
 if(semi<0)return escape(text);
 const cost=full.slice(0,semi+1),at=text.indexOf(cost);if(at<0)return escape(text);
 return escape(text.slice(0,at))+'<span class="effect-cost"><small>ACTIVATION / CONDITIONS</small>'+escape(cost)+'</span>'+escape(text.slice(at+cost.length));
}

function activeMarkup(text,effect,escape){const semi=text.indexOf(';');if(!effect.mapped||semi<0)return escape(text);return '<span class="effect-cost"><small>ACTIVATION / CONDITIONS</small>'+escape(text.slice(0,semi+1))+'</span>'+escape(text.slice(semi+1));}
