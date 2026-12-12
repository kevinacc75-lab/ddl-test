// M6 (11 Dec 2026, Claude, RELAY-599 F1 / Kevy priority 2 "say which effect"): builds effect-zero.mjs.
// 1. PLAIN_ACTIVATIONS: Continuous / Field Spells and Traps in the 10 decks whose activation effect (EFFECT_TYPE_ACTIVATE,
//    no SetDescription, so the engine reports description 0) has no SetOperation: activating them puts the card face-up
//    and resolves nothing. Read from the bundled scripts; a card is skipped if any other description-0 effect of it could
//    also be offered from the hand or Spell & Trap Zone, so the label can never land on a real effect.
// 2. ZERO_TITLES: hand-written short names for the description-0 monster effects people meet in response windows. Each
//    clause is checked here to be literal text of the bundled card; the page also finds it in the TCG wording.
// 3. JOB E (12 Dec 2026, dot's "CONTENT - JOB E - priority effect labels.json", copied to tools/job-e-labels.json, sha256 29a18664...37c5,
//    pending Seto's fact check): reviewed activation labels replace the PLAIN text ("Activate True Light" etc.; Toon World is
//    removed so its reviewed "Pay 1000 LP" title shows), her zero titles replace the old ones by code, and TITLE_PATCHES
//    add or replace indexed titles over effect-titles.mjs key by key (other keys untouched). Every clause is checked literal.
// Run: node tools/build-effect-zero.mjs   (from the r67-13-cutscenes folder). Data only; no engine or script change.
import fs from 'node:fs';import zlib from 'node:zlib';
const db=JSON.parse(zlib.gunzipSync(fs.readFileSync('cards.json.gz'))),scripts=JSON.parse(zlib.gunzipSync(fs.readFileSync('scripts.json.gz')));
const decks=JSON.parse(fs.readFileSync('decks.json')).decks,codes=new Set();
for(const d of decks)for(const k of ['main','extra','side'])for(const c of d[k]||[])codes.add(typeof c==='object'?(c.code??c.id):c);
const ACT=/EFFECT_TYPE_(ACTIVATE|IGNITION|QUICK_O|QUICK_F|TRIGGER_O|TRIGGER_F)/;
const PLAIN={},kind=c=>c.type&4?(c.type&131072?'Continuous Trap':'Trap'):c.type&524288?'Field Spell':c.type&131072?'Continuous Spell':'Spell';
for(const code of [...codes].sort((a,b)=>a-b)){const card=db[code];if(!card||!(card.type&(2|4)))continue;
 const src=scripts['c'+(card.alias||code)+'.lua']||'',init=(src.split('initial_effect')[1]||'').split(/\nfunction /)[0];
 const blocks=init.split(/local\s+\w+\s*=\s*Effect\.CreateEffect|\w+\s*=\s*\w+:Clone\(\)/).slice(1);
 const zero=blocks.filter(b=>ACT.test(b)&&!/SetDescription/.test(b));
 const act=zero.filter(b=>/EFFECT_TYPE_ACTIVATE/.test(b));
 if(act.length!==1||/SetOperation/.test(act[0])||/SetTarget/.test(act[0]))continue;
 // A range-less SINGLE trigger on being sent to the GY / banished is offered from there (GY or banishment), never from hand or field.
 const leaves=b=>!/SetRange/.test(b)&&/EFFECT_TYPE_SINGLE/.test(b)&&/SetCode\((EVENT_TO_GRAVE|EVENT_REMOVE)\)/.test(b);
 const others=zero.filter(b=>b!==act[0]&&!leaves(b)&&(!/SetRange/.test(b)||/LOCATION_(HAND|SZONE|FZONE|ONFIELD)/.test(b)));
 if(others.length||!(card.type&(131072|524288)))continue;
 PLAIN[code]=kind(card)+' activated · no printed effect resolves yet';
}
const Z={
 59438930:[{loc:[2,4],clause:'When a monster on the field activates its effect, or when a Spell/Trap that is already face-up on the field activates its effect (Quick Effect): You can send this card from your hand or field to the GY; destroy that card on the field.',title:'Send to GY: destroy the activating card'}],
 27204311:[{loc:[2],clause:'During the Main Phase, if your opponent Normal or Special Summoned 5 or more monsters this turn (Quick Effect): You can Tribute as many face-up monsters on the field as possible, and if you do, Special Summon this card from your hand, then Special Summon 1 "Primal Being Token" (Rock/LIGHT/Level 11/ATK ?/DEF ?) to your opponent\'s field.',title:'Tribute all face-up monsters: summon it'}],
 32909498:[{loc:[4],clause:'When this card declares an attack, or if your opponent activates a monster effect (except during the Damage Step): You can target 1 face-up card your opponent controls; banish it, face-down.',title:'Banish a face-up card, face-down'}],
 68304193:[{loc:[4],clause:'When this card declares an attack, or if your opponent activates a monster effect (except during the Damage Step): You can look at your opponent\'s Extra Deck, and if you do, banish 1 monster from it, face-down.',title:'Banish 1 card from their Extra Deck'}],
 94392192:[{loc:[4],clause:'When this card declares an attack, or if your opponent activates a monster effect (except during the Damage Step): You can excavate up to 5 cards from the top of your opponent\'s Deck, banish 1 excavated card, face-down, and place the rest on the top of the Deck in the same order.',title:'Banish 1 of their top 5 Deck cards'}],
 67515699:[{loc:[4],clause:'If this card is Xyz Summoned, or if your opponent activates a monster effect in the hand or GY: You can detach 1 material from this card, then target 1 monster on the field; destroy it.',title:'Detach: destroy 1 monster'}],
 44405066:[{loc:[4],clause:'Once per turn (Quick Effect): You can detach 1 material from this card, then target 1 "Red-Eyes" Normal Monster in your GY; Special Summon it.',title:'Detach: revive a Red-Eyes Normal Monster'}],
 42141493:[{loc:[16],clause:'Once, during this End Phase, if the number of cards in your hand is more than the number of cards your opponent controls +6, you must randomly shuffle cards from your hand into the Deck so the number in your hand equals the number your opponent controls +6.',title:'End Phase: trim hand to their cards +6'}],
 43219114:[{loc:[16],clause:'You can banish this card from your GY; Ritual Summon 1 Ritual Monster from your hand, by Tributing "Blue-Eyes White Dragon(s)" from your hand or field whose total Levels equal its Level.',title:'Banish from GY: Ritual Summon'}]
};
const JE=JSON.parse(fs.readFileSync('tools/job-e-labels.json'));
for(const c of JE.removePlainActivationCodes)delete PLAIN[c];
for(const [c,l] of Object.entries(JE.replacePlainActivationsByCode)){if(!PLAIN[c])throw Error('plain label for a card not in the plain list: '+c);if(l.length>40)throw Error('label over 40: '+c);PLAIN[c]=l}
for(const [c,l] of Object.entries(JE.replaceZeroTitlesByCode))Z[c]=l;
const TP=JE.replaceEffectTitlesByCodeAndKey;
// 4. dot's 48 indexed labels (RELAY-615, 12 Dec 2026; "DDL-Job-E-indexed-title-delta.json" copied byte for byte to
//    tools/job-e-indexed-48.json, sha256 ea65bfa8...f2ca, pending Seto's fact check): new code/key pairs merged into
//    TITLE_PATCHES. Every pair is new; an existing title or patch key is an error, never silently replaced. ZEUS index 0 is
//    not in the file (held by dot).
const IX=JSON.parse(fs.readFileSync('tools/job-e-indexed-48.json')).replaceEffectTitlesByCodeAndKey;
for(const [code,ks] of Object.entries(IX)){TP[code]=TP[code]||{};for(const [k,v] of Object.entries(ks)){if(TP[code][k])throw Error('indexed label already patched: '+code+':'+k);TP[code][k]=v}}
// 5. Seto RELAY-617 F2 (12 Dec): Fenrir and Ogre act on the OPPONENT's card / Deck; say "their" (Konami text).
// 1800 -> 2100 (dot RELAY-624 row 3, 12 Dec): Ogre's short name says what goes where for a novice (37 characters); the expanded
//    text keeps "up to 5", the reveal and the rest returned in order.
const THEIR={32909498:'Banish their face-up card face-down',94392192:'Banish 1 of their top cards face-down'};
for(const [c,t] of Object.entries(THEIR)){if(!Z[c]||Z[c].length!==1)throw Error('expected one zero title: '+c);Z[c]=[{...Z[c][0],title:t}];
 for(const [k,v] of Object.entries(TP[c]||{}))if(v.clause===Z[c][0].clause)TP[c][k]={...v,title:t}} // same clause on its indexed key: same name
for(const [code,ks] of Object.entries(TP))for(const v of Object.values(ks)){if(!db[code].desc.includes(v.clause))throw Error('patch clause not literal: '+code);if(v.title.length>40)throw Error('patch title over 40: '+code)}
for(const [code,list] of Object.entries(Z)){const t=db[code].desc;for(const v of list){if(!t.includes(v.clause))throw Error('clause not literal: '+code);if(v.title.length>40)throw Error('title over 40: '+code)}}
const out=`// GENERATED by tools/build-effect-zero.mjs (M6, 11 Dec 2026). Data only. See that file for the rules.\nexport const PLAIN_ACTIVATIONS=${JSON.stringify(PLAIN,null,0)};\nexport const ZERO_TITLES=${JSON.stringify(Z)};\nexport const TITLE_PATCHES=${JSON.stringify(TP)};\n`;
fs.writeFileSync('effect-zero.mjs',out);console.log('plain',Object.keys(PLAIN).length,Object.entries(PLAIN).map(([c,l])=>c+' '+db[c].name+' = '+l).join('\n'),'\nzero titles',Object.keys(Z).length,'title patches',Object.keys(TP).length);
