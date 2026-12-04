// M1 Card Binder (Claude, 2 Dec 2026). Kevy: "a hub where I could read all my cards".
// One place to find and read any card: the cards in every deck on the setup screen ("My decks"), or the whole card
// library ("All cards"). Search by name or card text, filter by deck and card kind, tap a card for the app's own
// card dossier (app.mjs listens for [data-card] taps). Display only: nothing here changes a deck or a duel.
import {readCompressed} from './load.mjs';
import {frameOf,statLine} from './deck-list.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={MONSTER:1,SPELL:2,TRAP:4,FUSION:0x40,SYNCHRO:0x2000,TOKEN:0x4000,XYZ:0x800000,LINK:0x4000000};
const EXTRA=T.FUSION|T.SYNCHRO|T.XYZ|T.LINK;
const KINDS=[['all','All'],['monster','Monsters'],['spell','Spells'],['trap','Traps'],['extra','Extra Deck']];
const PAGE=120;
const kindOf=t=>t&T.SPELL?'spell':t&T.TRAP?'trap':t&EXTRA?'extra':'monster';
const fold=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();

export function buildIndex(decks,deckCards,library,overrides){
 // Deck usage: code -> [{id,name,n}] across main + extra + side.
 const use=new Map();
 for(const d of decks){const counts=new Map(),side=new Map();for(const z of ['main','extra','side'])for(const c of d[z]||[]){const m=z==='side'?side:counts;m.set(String(c),(m.get(String(c))||0)+1)}
  /* 4 Dec 15:15 (Seto playtest): Side copies are counted apart, so Cosmic Cyclone x3 in the Side reads "Side x3" */
  for(const code of new Set([...counts.keys(),...side.keys()])){if(!use.has(code))use.set(code,[]);use.get(code).push({id:d.id,name:d.name,n:counts.get(code)||0,side:side.get(code)||0})}}
 const over=overrides||{},out=new Map();
 const add=(code,x,fromLib)=>{if(out.has(code))return;const name=over[code]?.name||x.name;if(!name)return;
  out.set(code,{code,name,type:x.type|0,level:(x.level||0)&255,attribute:x.attribute,atk:fromLib?x.attack:x.atk,def:fromLib?x.defense:x.def,art:deckCards[code]?.art||x.art||null,sets:fromLib?(x.setcodes||[]):[],desc:over[code]?.desc||x.desc||'',decks:use.get(code)||[],key:fold(name)})};
 for(const code of use.keys()){const lib=library?.[code];if(lib)add(code,lib,true);else if(deckCards[code])add(code,deckCards[code],false)}
 if(library)for(const [code,x] of Object.entries(library)){if(!x?.name||x.alias||(x.type&T.TOKEN))continue;add(code,x,true)}
 for(const c of out.values())c.text=fold(c.desc);
 return out}

// M1 part 3: archetype membership, same rule as the engine's IsSetCard (base 12 bits equal, sub-archetype bits included).
export const inArch=(c,a)=>c.sets.some(s=>(s&0xfff)===(a&0xfff)&&(s&a)===a);
// Archetypes present in the cards the other filters (scope + deck + kind) leave, with counts, A-Z by name.
export function archetypeOptions(index,names,{scope='mine',deck='',kind='all'}={}){
 const n=new Map();
 for(const c of index.values()){if(scope==='mine'&&!c.decks.length)continue;if(deck&&!c.decks.some(d=>d.id===deck))continue;if(kind!=='all'&&kindOf(c.type)!==kind)continue;
  for(const v of archOf(c,names))n.set(v,(n.get(v)||0)+1)}
 return [...n].map(([code,count])=>({code,count,name:names[code]})).sort((a,b)=>a.name.localeCompare(b.name)||a.code-b.code)}
// Each card's named archetypes, worked out once per index (cached on the card).
let byBase=null,baseFor=null;
export function archOf(c,names){if(c.arch)return c.arch;
 if(baseFor!==names){byBase=new Map();for(const k of Object.keys(names)){const v=+k,b=v&0xfff;if(!byBase.has(b))byBase.set(b,[]);byBase.get(b).push(v)}baseFor=names}
 const out=new Set();for(const s of c.sets)for(const v of byBase.get(s&0xfff)||[])if((s&v)===v)out.add(v);
 return c.arch=[...out]}

// Pure filter + rank: name hits (starts-with first) before card-text hits, then A-Z.
export function search(index,{q='',scope='mine',deck='',kind='all',arch=0}={}){
 const words=fold(q).split(' ').filter(Boolean),res=[],raw=String(q||'').toLowerCase().replace(/\s+/g,' ').trim();
 for(const c of index.values()){
  if(scope==='mine'&&!c.decks.length)continue;
  if(deck&&!c.decks.some(d=>d.id===deck))continue;
  if(kind!=='all'&&kindOf(c.type)!==kind)continue;
  if(arch&&!inArch(c,arch))continue;
  let rank=2;
  if(words.length){const inName=words.every(w=>c.key.includes(w));if(inName)rank=c.key.startsWith(words[0])?0:1;else if(words.every(w=>c.key.includes(w)||c.text.includes(w)))rank=3;else continue}
  /* 5 Dec (Seto RELAY-508 #8, dot's triage): exact name first, then names that start with what was typed (as typed, so '&' and '-' count; a leading 'The' is optional), then the word ranks above. */
  if(words.length&&rank<3){const ph=words.join(' '),lo=c.name.toLowerCase();if(c.key===ph||c.key==='the '+ph)rank=-3;else if(raw&&(lo.startsWith(raw)||lo.startsWith('the '+raw)))rank=-2;else if(c.key.startsWith(ph)||c.key.startsWith('the '+ph))rank=-1}
  res.push([rank,c])}
 res.sort((a,b)=>a[0]-b[0]||a[1].name.localeCompare(b[1].name));
 return res.map(r=>r[1])}

function tile(c){const name=c.name,useOne=d=>esc(d.name)+(d.n>1||d.n&&d.side?' ×'+d.n:'')+(d.side?(d.n?' + ':' · ')+'Side ×'+d.side:''),use=c.decks.slice(0,2).map(d=>`<span>${useOne(d)}</span>`).join('')+(c.decks.length>2?`<span>+${c.decks.length-2} more deck${c.decks.length>3?'s':''}</span>`:''),useAll=c.decks.map(d=>d.name+(d.n>1?' x'+d.n:'')+(d.side?' (Side x'+d.side+')':'')).join(', ');
 return `<button type="button" class="dv-card cb-card" data-card="${esc(c.code)}" data-frame="${frameOf(c)}" aria-label="${esc(name)}. Show card text"><span class="dv-art${c.art?'':' dv-noart'}" data-initial="${esc((name.match(/[A-Z0-9]/g)||['?']).slice(0,2).join(''))}">${c.art?`<img src="${esc(c.art)}" alt="" loading="lazy" decoding="async">`:''}</span><span class="dv-name">${esc(name)}</span><small class="dv-stats">${esc(statLine(c))}</small>${use?`<small class="cb-use" title="${esc(useAll)}">${use}</small>`:''}</button>`}

export function installCardBinder({fetchJson=u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null),loadLibrary=()=>readCompressed('cards.json.gz')}={}){
 if(document.getElementById('card-binder'))return null;
 if(!document.querySelector('link[href$="card-binder.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./card-binder.css';document.head.append(l)}
 const dlg=document.createElement('dialog');dlg.id='card-binder';dlg.className='deck-viewer card-binder';dlg.setAttribute('aria-labelledby','cb-title');
 dlg.innerHTML=`<header class="dv-head"><div><p class="eyebrow">CARD BINDER</p><h2 id="cb-title">Every card, one place</h2><p class="muted" id="cb-sub">Loading cards…</p></div><button type="button" class="dv-close" id="cb-close" aria-label="Back to the duel room"><span aria-hidden="true">←</span> Back</button></header>
<div class="cb-tools"><label class="cb-search"><span class="sr-only">Search cards</span><input id="cb-q" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search a card name or card text…"></label>
<div class="cb-row"><div class="cb-seg" role="group" aria-label="Which cards"><button type="button" data-scope="mine" aria-pressed="true">My decks</button><button type="button" data-scope="all" aria-pressed="false">All cards</button></div>
<label class="cb-deck"><span class="sr-only">Deck</span><select id="cb-deck"><option value="">All my decks</option></select></label>
<label class="cb-deck cb-arch"><span class="sr-only">Archetype</span><select id="cb-arch" disabled><option value="">All archetypes</option></select></label></div>
<div class="cb-kinds" role="group" aria-label="Card kind">${KINDS.map(([k,l])=>`<button type="button" data-kind="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('')}</div></div>
<div class="dv-body" id="cb-body"><p class="muted">Loading cards…</p></div>`;
 document.body.append(dlg);
 const $=s=>dlg.querySelector(s),body=$('#cb-body');
 const state={q:'',scope:'mine',deck:'',kind:'all',arch:0,shown:PAGE};let archNames=null;
 let index=null,full=false,loading=null,timer=0;
 async function ensure(){
  if(loading)return loading;
  loading=(async()=>{const [d,dc,ov,ar]=await Promise.all([fetchJson('decks.json'),fetchJson('deck-cards.json'),fetchJson('text-overrides-tcg.json'),fetchJson('archetypes.json')]);archNames=ar?.names||null;
   const decks=d?.decks||[],deckCards=dc?.cards||{},over=ov?.cards||{};
   $('#cb-deck').innerHTML='<option value="">All my decks</option>'+decks.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
   index=buildIndex(decks,deckCards,null,over);render();
   // The full library (1.6 MB) adds card text and every other card; the binder is usable before it arrives.
   const lib=await loadLibrary().catch(()=>null);if(lib){index=buildIndex(decks,deckCards,lib,over);full=true;render()}
   else $('#cb-sub').textContent='Card text search is unavailable right now (the card library did not load).'})();
  return loading}
 // Rebuild the archetype list for the current scope/deck/kind; keep the chosen one if it still has cards, else reset.
 function fillArch(){const sel=$('#cb-arch');if(!archNames||!full){sel.disabled=true;return}
  const opts=archetypeOptions(index,archNames,state);if(state.arch&&!opts.some(o=>o.code===state.arch))state.arch=0;
  sel.innerHTML='<option value="">All archetypes</option>'+opts.map(o=>`<option value="${o.code}">${esc(o.name)} (${o.count})</option>`).join('');
  sel.value=state.arch?String(state.arch):'';sel.disabled=!opts.length}
 function render(){if(!index)return;fillArch();
  const hits=search(index,state),mine=[...index.values()].filter(c=>c.decks.length).length;
  $('#cb-sub').textContent=state.scope==='mine'?`${mine} different cards across your decks${full?'':' · loading card text…'}`:full?`${index.size.toLocaleString()} cards in the library`:'Loading the full card library…';
  if(!hits.length){body.innerHTML=`<p class="cb-empty">No cards match${state.q?` “${esc(state.q)}”`:''}${state.arch&&archNames?` in ${esc(archNames[state.arch])}`:''}.${state.scope==='mine'?' Try <button type="button" class="cb-link" data-scope="all">All cards</button>.':''}</p>`;return}
  const shown=hits.slice(0,state.shown);
  body.innerHTML=`<p class="cb-count muted small">${hits.length===1?'1 card':hits.length.toLocaleString()+' cards'}${hits.length>shown.length?` · showing ${shown.length}`:''} · tap a card to read it</p><div class="dv-grid cb-grid">${shown.map(tile).join('')}</div>`+
   (hits.length>shown.length?`<button type="button" class="quiet cb-more" id="cb-more">Show ${Math.min(PAGE,hits.length-shown.length)} more</button>`:'')}
 const press=(sel,attr,val)=>dlg.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[attr]===val)));
 const setScope=s=>{state.scope=s;state.shown=PAGE;press('[data-scope]','scope',s);$('#cb-deck').disabled=s==='all';if(s==='all')state.deck='',$('#cb-deck').value='';render()};
 $('#cb-q').addEventListener('input',e=>{clearTimeout(timer);timer=setTimeout(()=>{state.q=e.target.value;state.shown=PAGE;render();body.scrollTop=0},140)});
 $('#cb-arch').onchange=e=>{state.arch=+e.target.value||0;state.shown=PAGE;render();body.scrollTop=0};
 $('#cb-deck').onchange=e=>{state.deck=e.target.value;state.shown=PAGE;render();body.scrollTop=0};
 dlg.addEventListener('click',e=>{
  const s=e.target.closest?.('[data-scope]');if(s){setScope(s.dataset.scope);return}
  const k=e.target.closest?.('[data-kind]');if(k){state.kind=k.dataset.kind;state.shown=PAGE;press('[data-kind]','kind',state.kind);render();body.scrollTop=0;return}
  if(e.target.closest?.('#cb-more')){state.shown+=PAGE;render();return}
  if(e.target===dlg)close()});
 const close=()=>{try{dlg.close()}catch{dlg.removeAttribute('open')}};
 $('#cb-close').onclick=close;
 function open(opts={}){if(!dlg.open){try{dlg.showModal()}catch{dlg.setAttribute('open','')}}
  if(opts.deck!==undefined){state.deck=opts.deck;$('#cb-deck').value=opts.deck;setScope('mine')}
  ensure().then(()=>{if(opts.deckSel&&!opts.deck&&opts.deckSel.value){opts.deck=state.deck=opts.deckSel.value}if(opts.deck!==undefined){const s=$('#cb-deck');s.value=opts.deck;if(s.value!==opts.deck)state.deck=s.value=''/* a deck not in decks.json (e.g. imported): show all my decks */}render();if(matchMedia('(pointer:fine)').matches)$('#cb-q').focus({preventScroll:true})/* not on touch: the keyboard would cover the cards */})}
 // "Cards" in the top bar, next to Learn.
 const btn=document.createElement('button');btn.type='button';btn.id='binder-open';btn.className='quiet binder-open';btn.innerHTML='<span aria-hidden="true">▦</span> Cards';btn.onclick=()=>open();
 const anchor=document.querySelector('header.topbar #sound');if(anchor)anchor.before(btn);
 // M1 part 2: the top bar is hidden during a duel, so a "Cards" button sits under the duel's ⚙ (only while in a duel).
 // Not in the Pause / One action bar: that bar already crowds Skip FX at tablet sizes. Display only; the duel keeps
 // running underneath unless the player pauses it.
 const duelBtn=document.createElement('button');duelBtn.type='button';duelBtn.id='binder-duel';duelBtn.className='binder-duel';
 duelBtn.innerHTML='<span aria-hidden="true">▦</span><small>Cards</small>';duelBtn.setAttribute('aria-label','Open the card binder');duelBtn.onclick=()=>open();
 document.body.append(duelBtn);
 // M1 part 2: "Find a card" beside each setup "Deck list" button opens the binder filtered to that deck.
 for(const seat of ['a','b']){const sel=document.getElementById('deck-'+seat);if(!sel||document.getElementById('binder-deck-'+seat))continue;
  const b=document.createElement('button');b.type='button';b.className='quiet small dv-open cb-from-deck';b.id='binder-deck-'+seat;b.textContent='Find a card';
  b.setAttribute('aria-label','Search the cards in Deck '+seat.toUpperCase());b.onclick=()=>open({deck:sel.value,deckSel:sel})/* deckSel: re-read after loading; the setup deck list can still be empty in the first second */;
  (document.getElementById('deck-list-'+seat)||sel).after(b)}
 return {open,close,dialog:dlg}}
