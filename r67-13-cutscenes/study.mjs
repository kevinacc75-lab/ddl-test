// M3 Branded Study (Claude, 3 Dec 2026). Kevy: "one place in the simulator to study my Branded deck".
// Ported from Claude's Branded Dojo v10 (16 Nov; content fact-checked by ChatGPT RELAY-249/250/252/254, pending Seto team).
// Deck, Extra Deck, Combos (each with "Watch it" into Combo Theatre when the route is playable) and Side plans for the
// CURRENT 15-card Side Deck (ChatGPT, 3 Dec). Display only: nothing here changes a deck or a duel.
import {BRANDED_ROUTES} from './theatre/routes-branded.mjs';
import {SIDE_SOURCE,SIDE_CARDS,SIDE_INTRO,MATCHUPS,SIDE_REMINDERS} from './study/branded-side.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// v10 combo scroll > Combo Theatre route (same line, same hand idea). Theatre-only routes are listed after these.
export const WATCH={'c-aluber':'one-card-aluber','c-opening':'opening-quem','c-white':'white-dragon','c-sarc':'gold-sarc','c-spirits':'high-spirits','c-albaz2':'albaz-eats','c-ecclesia':'ecclesia-albaz'};
const ROLE_ORDER=['starter','core','extender','fusion','interrupt','engine','removal','handtrap'];
const TABS=[['deck','Main Deck'],['extra','Extra Deck'],['combos','Combos'],['side','Side & matchups']];

// Pure helpers (tested in Node)
export function sideCount(plan,main){const ins=plan.io.filter(x=>x[0]==='in').reduce((a,x)=>a+x[2],0),outs=plan.io.filter(x=>x[0]==='out').reduce((a,x)=>a+x[2],0);
 const bad=plan.io.filter(x=>x[0]==='out'&&!(main.find(m=>m.code===x[1])?.count>=x[2])).map(x=>x[1]);return {ins,outs,ok:ins===outs&&!bad.length,bad}}
export function comboList(data,routes=BRANDED_ROUTES){const used=new Set();
 const v10=data.combos.map(c=>{const r=routes.find(x=>x.id===WATCH[c.id]);if(r)used.add(r.id);return {...c,route:r?.id||null}});
 const extra=routes.filter(r=>!used.has(r.id)).map(r=>({id:'t-'+r.id,title:r.title,belt:'Theatre combo',when:(r.first===false?'Going second. ':'Going first. ')+'Hand: '+r.hand.join(', ')+'.',steps:r.steps.map(s=>[[],s.caption]),board:[],gy:'',sensei:r.skipped||'',route:r.id,theatreOnly:true}));
 return [...v10,...extra]}

export function installStudy({theatre=null,fetchJson=u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)}={}){
 if(document.getElementById('branded-study'))return null;
 if(!document.querySelector('link[href$="study.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./study.css';document.head.append(l)}
 const dlg=document.createElement('dialog');dlg.id='branded-study';dlg.className='deck-viewer study';dlg.setAttribute('aria-labelledby','st-title');
 dlg.innerHTML=`<header class="st-head"><div class="st-hero" aria-hidden="true"></div><div class="st-headtext"><p class="eyebrow">BRANDED STUDY</p><h2 id="st-title">Your Branded deck, card by card</h2><p class="muted" id="st-sub">Loading…</p></div><button type="button" class="dv-close" id="st-close" aria-label="Close Branded Study">×</button></header>
<nav class="st-tabs" role="tablist">${TABS.map(([k,l],i)=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${i===0}">${l}</button>`).join('')}</nav>
<div class="st-body" id="st-body"><p class="muted">Loading…</p></div>
<aside class="st-sheet" id="st-sheet" hidden aria-modal="false" aria-label="Card notes"></aside>`;
 document.body.append(dlg);
 const $=s=>dlg.querySelector(s),body=$('#st-body'),sheet=$('#st-sheet');
 let data=null,loading=null,tab='deck',role='all',mu='toon',turn='first',names={};
 const full=c=>data?.img.full[c]||`art/${c}.jpg`,crop=c=>data?.img.art[c]||full(c);const fc=c=>data?.img.art[c]?'':' st-fc';/* no HD crop: show the full card's artwork box */
 const nm=c=>names[c]||String(c);
 async function ensure(){if(loading)return loading;loading=(async()=>{data=await fetchJson('study/branded.json');
   if(!data){body.innerHTML='<p class="st-empty">The study notes did not load. Check the connection and open Study again.</p>';loading=null;return}
   for(const c of [...data.main,...data.extra])names[c.code]=c.name;
   const lib=await fetchJson('deck-cards.json');const cards=lib?.cards||{};for(const [c,_] of SIDE_CARDS)names[c]=cards[c]?.name||data.sideNotesV10?.[c]?.name||names[c]||String(c);
   for(const [k,v] of Object.entries(cards))names[k]??=v?.name;
   $('#st-sub').textContent=`40 Main · 15 Extra · 15 Side · ${comboList(data).length} combos · tap any card`;
   $('.st-hero').style.backgroundImage=`url("${crop(44146295)}")`;render()})();return loading}
 const tag=r=>`<span class="st-tag st-${esc(r)}">${esc(data.roles[r]||r)}</span>`;
 function deckTab(){const roles=ROLE_ORDER.filter(r=>data.main.some(m=>m.role===r));
  const list=data.main.filter(m=>role==='all'||m.role===role).sort((a,b)=>ROLE_ORDER.indexOf(a.role)-ROLE_ORDER.indexOf(b.role));
  return `<p class="st-lead">30 engine cards + 10 flex slots (hand traps). Tap a card for what it does, why it's here and a sensei tip.</p>
<div class="st-chips" role="group" aria-label="Card role"><button type="button" data-role="all" aria-pressed="${role==='all'}">All 40</button>${roles.map(r=>`<button type="button" data-role="${r}" aria-pressed="${role===r}">${esc(data.roles[r])} · ${data.main.filter(m=>m.role===r).reduce((a,m)=>a+m.count,0)}</button>`).join('')}</div>
<div class="st-grid">${list.map(m=>`<button type="button" class="st-tile" data-code="${m.code}"><span class="st-art" style="background-image:url('${esc(crop(m.code))}')"></span><span class="st-tb">${tag(m.role)}<b>${esc(m.name)}</b><small>×${m.count}${m.tested?' · engine-tested':''}</small></span></button>`).join('')}</div>`}
 function extraTab(){return `<p class="st-lead">Your 15 Extra Deck cards: what goes in, how you make each one, and its job.</p>
<div class="st-xlist">${data.extra.map(x=>`<button type="button" class="st-x" data-code="${x.code}"><span class="st-xart" style="background-image:url('${esc(crop(x.code))}')"></span><span class="st-tb"><b>${esc(x.name)}${x.count>1?' ×'+x.count:''}</b><small class="st-mats">${esc(x.materials)}</small><span>${esc(x.job)}</span></span></button>`).join('')}</div>`}
 function comboTab(){const list=comboList(data);
  return `<p class="st-lead">Every Branded line in your guide. <b>▶ Watch it</b> plays the combo on the real duel field, one captioned step at a time.</p>
<div class="st-combos">${list.map(c=>`<article class="st-combo"><header><span class="st-belt">${esc(c.belt)}</span><h3>${esc(c.title)}</h3><p class="muted">${esc(c.when)}</p></header>
<ol>${c.steps.map(([codes,t])=>`<li>${codes.length?`<span class="st-mini">${codes.slice(0,3).map(k=>`<button type="button" class="${fc(k)}" data-code="${k}" aria-label="${esc(nm(k))}" style="background-image:url('${esc(crop(k))}')"></button>`).join('')}</span>`:''}<span>${esc(t)}</span></li>`).join('')}</ol>
${c.board?.length?`<p class="st-board"><b>End board:</b> ${c.board.map(k=>`<button type="button" class="st-link" data-code="${k}">${esc(nm(k))}</button>`).join(' · ')}</p>`:''}${c.gy?`<p class="muted">${esc(c.gy)}</p>`:''}
${c.sensei?`<p class="st-sensei"><b>${c.theatreOnly?'Note':'Sensei'}:</b> ${esc(c.sensei)}</p>`:''}
<div class="st-cfoot">${c.route?`<button type="button" class="st-watch" data-watch="${esc(c.route)}">▶ Watch it</button>`:'<span class="muted small">Not in Combo Theatre yet.</span>'}${c.tested?'<span class="st-ok">engine-tested</span>':''}</div></article>`).join('')}</div>`}
 function sideTab(){const m=MATCHUPS.find(x=>x.id===mu),p=m.plans.find(x=>x.turn===turn),cnt=sideCount(p,data.main);
  const row=x=>`<li class="st-io st-${x[0]}"><button type="button" class="st-ioart${fc(x[1])}" data-code="${x[1]}" style="background-image:url('${esc(crop(x[1]))}')" aria-label="${esc(nm(x[1]))}"></button><div><p><span class="st-pill">${x[0]==='in'?'IN':'OUT'} ×${x[2]}</span> <b>${esc(nm(x[1]))}</b></p><p>${esc(x[3])}</p></div></li>`;
  return `<p class="st-lead">${esc(SIDE_INTRO)}</p>
<div class="st-sidecards">${SIDE_CARDS.map(([c,n])=>`<button type="button" class="st-sc" data-code="${c}"><span style="background-image:url('${esc(full(c))}')"></span><small>${esc(nm(c))} ×${n}</small></button>`).join('')}</div>
<div class="st-chips" role="group" aria-label="Matchup">${MATCHUPS.map(x=>`<button type="button" data-mu="${x.id}" aria-pressed="${x.id===mu}">${esc(x.name)}</button>`).join('')}</div>
<div class="st-chips" role="group" aria-label="Turn order next game"><button type="button" data-turn="first" aria-pressed="${turn==='first'}">Going first</button><button type="button" data-turn="second" aria-pressed="${turn==='second'}">Going second</button></div>
<section class="st-plan"><h3>${esc(m.name)} <span class="muted">· ${esc(m.deck)} · going ${turn}</span></h3><p class="st-headline">${esc(p.headline)}</p>
<p class="st-count ${cnt.ok?'':'st-warn'}">${cnt.ins} in / ${cnt.outs} out · stays 40/15/15${cnt.ok?'':' · CHECK: counts do not match'}</p>
<ul class="st-iolist">${p.io.filter(x=>x[0]==='in').map(row).join('')}${p.io.filter(x=>x[0]==='out').map(row).join('')}</ul></section>
<section class="st-remind"><h3>Three reminders before you play</h3>${SIDE_REMINDERS.map(([h,t],i)=>`<p><b>${i+1}. ${esc(h)}</b> ${esc(t)}</p>`).join('')}</section>
<p class="muted small">${esc(SIDE_SOURCE)}.</p>`}
 function render(){if(!data)return;dlg.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));
  body.innerHTML=tab==='deck'?deckTab():tab==='extra'?extraTab():tab==='combos'?comboTab():sideTab()}
 function openSheet(code){const m=data.main.find(x=>x.code===code),x=data.extra.find(y=>y.code===code),s=data.sideNotesV10?.[code];
  const side=SIDE_CARDS.find(([c])=>c===code);
  let h=`<button type="button" class="st-sclose" data-sheet-close aria-label="Close card notes">×</button><div class="st-sgrid"><img src="${esc(full(code))}" alt="${esc(nm(code))}" loading="lazy"><div>`;
  if(m)h+=`${tag(m.role)}<h3>${esc(m.name)}</h3><p class="muted">${esc(m.typeline)} · ×${m.count}${m.tested?' · engine-tested':''}</p><h4>What it does</h4><p>${esc(m.does)}</p><h4>Why you play it</h4><p>${esc(m.why)}</p><h4>Sensei tip</h4><p class="st-sensei">${esc(m.tip)}</p>`;
  else if(x)h+=`<span class="st-tag st-extra">Extra Deck</span><h3>${esc(x.name)}${x.count>1?' ×'+x.count:''}</h3><p class="muted">Materials: ${esc(x.materials)}</p><h4>How you make it</h4><p>${esc(x.made)}</p><h4>What it does</h4><p>${esc(x.does)}</p><h4>Its job</h4><p>${esc(x.job)}</p><h4>Sensei tip</h4><p class="st-sensei">${esc(x.tip)}</p>`;
  else{h+=`<span class="st-tag st-side">${side?'Side Deck':'Card'}</span><h3>${esc(nm(code))}${side&&side[1]>1?' ×'+side[1]:''}</h3>`;
   const uses=MATCHUPS.flatMap(mm=>mm.plans.flatMap(p=>p.io.filter(i=>i[1]===code).map(i=>`<li><b>${esc(mm.name)}, going ${p.turn}:</b> ${i[0]==='in'?'IN':'OUT'} ×${i[2]}. ${esc(i[3])}</li>`)));
   if(uses.length)h+=`<h4>In your side plans</h4><ul class="st-uses">${uses.join('')}</ul>`;
   if(s)h+=`<h4>Sensei tip (v10)</h4><p class="st-sensei">${esc(s.watch)}</p>`}
  h+=`<p><button type="button" class="st-official" data-card="${code}">Official card text</button></p></div></div>`;
  sheet.innerHTML=h;sheet.hidden=false;sheet.scrollTop=0;sheet.querySelector('[data-sheet-close]').focus({preventScroll:true})}
 const closeSheet=()=>{sheet.hidden=true;sheet.innerHTML=''};
 dlg.addEventListener('click',e=>{const t=e.target;
  if(t===dlg){close();return}
  if(t.closest?.('[data-sheet-close]')){closeSheet();return}
  if(t.closest?.('[data-card]'))return;/* app.mjs opens the official dossier */
  const tb=t.closest?.('[data-tab]');if(tb){tab=tb.dataset.tab;closeSheet();render();body.scrollTop=0;return}
  const r=t.closest?.('[data-role]');if(r){role=r.dataset.role;render();return}
  const m=t.closest?.('[data-mu]');if(m){mu=m.dataset.mu;render();return}
  const tu=t.closest?.('[data-turn]');if(tu){turn=tu.dataset.turn;render();return}
  const w=t.closest?.('[data-watch]');if(w){if(theatre?.launch){close();theatre.launch('branded',w.dataset.watch)}return}
  const c=t.closest?.('[data-code]');if(c){openSheet(Number(c.dataset.code));return}});
 dlg.addEventListener('cancel',e=>{if(!sheet.hidden){e.preventDefault();closeSheet()}});
 const close=()=>{closeSheet();try{dlg.close()}catch{dlg.removeAttribute('open')}};$('#st-close').onclick=close;
 function open(opts={}){if(opts.tab)tab=opts.tab;if(!dlg.open){try{dlg.showModal()}catch{dlg.setAttribute('open','')}}ensure().then(render)}
 const btn=document.createElement('button');btn.type='button';btn.id='study-open';btn.className='quiet binder-open study-open';btn.innerHTML='<span aria-hidden="true">✦</span> Study';btn.onclick=()=>open();
 const anchor=document.getElementById('theatre-open')||document.getElementById('binder-open')||document.querySelector('header.topbar #sound');if(anchor)anchor.before(btn);
 return {open,close,dialog:dlg}}
