// M3 Branded Study (Claude, 3 Dec 2026). Kevy: "one place in the simulator to study my Branded deck".
// Ported from Claude's Branded Dojo v10 (16 Nov; content fact-checked by ChatGPT RELAY-249/250/252/254, pending Seto team).
// Deck, Extra Deck, Combos (each with "Watch it" into Combo Theatre when the route is playable) and Side plans for the
// CURRENT 15-card Side Deck (ChatGPT, 3 Dec). Display only: nothing here changes a deck or a duel.
import PRACTICE_IDS0 from './theatre/practice-index.mjs';import {PRACTICE_489} from './theatre/routes-d489.mjs';import {PRACTICE_49X} from './theatre/routes-d49x.mjs';const PRACTICE_IDS=[...PRACTICE_IDS0,...PRACTICE_489.map(r=>r.id),...PRACTICE_49X.map(r=>r.id)];/* 4 Dec 17:15: + dot's RELAY-489 answers *//* 4 Dec: Practice items with an engine-proven answer route (dot RELAY-486, re-run by Claude) */
import {BRANDED_ROUTES} from './theatre/routes-branded.mjs';
import {SIDE_SOURCE,SIDE_CARDS,SIDE_INTRO,MATCHUPS,SIDE_REMINDERS,SIDE_PLANS_PENDING} from './study/branded-side.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// v10 combo scroll > Combo Theatre route (same line, same hand idea). Theatre-only routes are listed after these.
export const WATCH={'c-aluber':'one-card-aluber','c-opening':'opening-quem','c-white':'white-dragon','c-sarc':'gold-sarc','c-spirits':'high-spirits','c-albaz2':'albaz-eats','c-ecclesia':'ecclesia-albaz'};
const ROLE_ORDER=['starter','core','extender','fusion','interrupt','engine','removal','handtrap'];
const TABS=[['home','Study home'],['deck','Main Deck'],['extra','Extra Deck'],['combos','Combo Book'],['synergy','Synergy'],['traps','Vs hand traps'],['costs','Discard for costs'],['side','Side & matchups'],['rules','Rules'],['tips','Tips'],['quiz','Quiz'],['odds','Opening odds'],['play','Play around'],['opponents','Know your opponent'],['practice','Practice'],['path','7-day path'],['glossary','Glossary']];/* 4 Dec 18:45: dot's 100-term novice glossary (RELAY-491 E) */
// 3 Dec 19:00: Play around (88), Practice (hand trainer r2 60, puzzles 40, board breakers 18, choke points r3 60, mistakes 40) and the
// 7-day path = ChatGPT dot's RELAY-464/465/466 files, merged into study/practice.json. Pending Seto/team fact check.
/* 4 Dec (Seto playtest): the player sees one plain credit line, not the build provenance (that stays in the JSON files). */
const CREDIT=''/* 4 Dec (Seto playtest + dot): authorship stays in the source files, not on the player's screen */;
export const OPP={toon:'Ink Riot',toonfriend:'Toons (2026)',blueeyes:'Azure Sovereign',kashtira:'Sealed Horizon',mikanko:'Borrowed Bosses',sky:'Zero Protocol',luna:'Moonlit Hunt',hero:'HERO - Mask & Vision',dtw:'Time Typhoon'};
export const PKINDS=[['hands','Opening hands'],['puzzles','Puzzles'],['drills','Board breakers'],['choke','Hand-trap timing'],['mistakes','Mistakes'],['siderow','Pick your Side'],['synchro','Dark Dragon or Champions?']];
// 4 Dec 00:15: RELAY-471 (dot, new list) merged at build time: n471-* items first in each kind, Pick your Side rows, Side answers, 9 game plans,
// 31 tips, Quiz r3, 7-day path r2, White Dragon Why r2. Items needing a 2nd Albaz or old Side cards moved to practice.retired.
// 4 Dec 06:15: dot's RELAY-469 errata applied at build time (Claude): 70 field patches, synergy graph Dark Dragon node/edges, opening-quem
// captions + Why, v10 Opening combo wording; h30, p03, m25, m28, m36, m39, m40 restored with the errata fixes (8 HOLD rows stay retired).
const PATH_TAB={'Combos':'combos','Extra Deck':'extra','Discard for costs':'costs','Side & matchups':'side','Main Deck':'deck','Synergy':'synergy','Rules':'rules','Tips':'tips','Quiz':'quiz','Play around':'play','Practice':'practice','7-day path':'path'};
const PATH_KIND={hand:'hands',puzzle:'puzzles',drill:'drills',choke:'choke',mistake:'mistakes'};
/* 9 Dec (dot RELAY-529 D-6, Seto-checked mappings): player-facing names for the 7-day path's practice steps, keyed by stable ref (never by position). */
const PATH_LABEL={'n471-m02':'Mistake 2','n471-h01':'Opening hand 1','n471-m04':'Mistake 4','n471-p10':'Puzzle 10','n471-m07':'Mistake 7','n471-m08':'Mistake 8','n471-m10':'Mistake 10','n471-choke-11':'Hand-trap timing 11','n471-m09':'Mistake 9','n471-m01':'Mistake 1'};
// 3 Dec 18:15: Combo Encyclopedia (27), Synergy, Vs hand traps, Tips and matchup game plans = ChatGPT dot's RELAY-462/463 Study JSON,
// merged into study/extra.json (codes checked against the 40/15/15 list, Watch it ids against the live routes). Pending Seto/team fact check.
export const EDGE={searches:'searches',summons:'summons','sends-to-gy':'sends to GY','fusion-material':'is material for','gy-payoff':'pays off from GY for',protects:'protects',recycles:'recycles'};
export function synergyFor(syn,code){return {out:syn.edges.filter(e=>e.from===code),inn:syn.edges.filter(e=>e.to===code),locks:syn.locks.filter(l=>l.code===code)}}
const TIP_TAGS=[['all','All'],['combo','Combos'],['cost','Costs'],['rules','Rules'],['siding','Siding'],['habit','Habits']];
// 3 Dec 15:15: Costs, Rules and Quiz = ChatGPT dot's RELAY-457/458 files (Discard priority r2, Rules primer, Quiz r2 + part 2), pre-built into
// study/notes.json (text escaped at build time, only p/h3/h4/ul/li/b/code/a[https] tags). Pending Seto/team fact check.

// Pure helpers (tested in Node)
export function sideCount(plan,main){const ins=plan.io.filter(x=>x[0]==='in').reduce((a,x)=>a+x[2],0),outs=plan.io.filter(x=>x[0]==='out').reduce((a,x)=>a+x[2],0);
 const bad=plan.io.filter(x=>x[0]==='out'&&!(main.find(m=>m.code===x[1])?.count>=x[2])).map(x=>x[1]);return {ins,outs,ok:ins===outs&&!bad.length,bad}}
export function comboList(data,routes=BRANDED_ROUTES){const used=new Set();
 const v10=data.combos.map(c=>{const r=routes.find(x=>x.id===WATCH[c.id]);if(r)used.add(r.id);return {...c,route:r&&!r.skipped?r.id:null}});
 const extra=routes.filter(r=>!used.has(r.id)&&!r.skipped&&r.group!=='enc').map(r=>({id:'t-'+r.id,title:r.title,belt:'Theatre combo',when:(r.first===false?'Going second. ':'Going first. ')+'Hand: '+r.hand.join(', ')+'.',steps:r.steps.map(s=>[[],s.caption]),board:[],gy:'',sensei:r.skipped||'',route:r.id,theatreOnly:true}));
 return [...v10,...extra]}

export function quizScore(quiz,answers){let right=0,done=0;quiz.forEach((q,i)=>{if(answers[i]!=null){done++;if(answers[i]===q.best)right++}});return {right,done,total:quiz.length}}

export function installStudy({theatre=null,fetchJson=u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)}={}){
 if(document.getElementById('branded-study'))return null;
 if(!document.querySelector('link[href$="study.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./study.css';document.head.append(l)}
 const dlg=document.createElement('dialog');dlg.id='branded-study';dlg.className='deck-viewer study';dlg.setAttribute('aria-labelledby','st-title');
 dlg.innerHTML=`<header class="st-head"><div class="st-hero" aria-hidden="true"></div><div class="st-headtext"><p class="eyebrow">BRANDED STUDY</p><h2 id="st-title"><span class="st-title-long">Your Branded deck, card by card</span><span class="st-title-compact">Branded Study</span></h2><p class="muted" id="st-sub">Loading…</p></div><button type="button" class="dv-close" id="st-close" aria-label="Back to the duel room"><span aria-hidden="true">←</span> Back</button></header>
<nav class="st-tabs" role="tablist">${TABS.map(([k,l],i)=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${i===0}">${l}</button>`).join('')}</nav>
<div class="st-compact-nav"><label for="st-section">Section</label><select id="st-section" aria-controls="st-body">${TABS.map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join('')}</select></div>
<div class="st-body" id="st-body"><p class="muted">Loading…</p></div>
<aside class="st-sheet" id="st-sheet" hidden aria-modal="false" aria-label="Card notes"></aside>`;
 document.body.append(dlg);
 const $=s=>dlg.querySelector(s),body=$('#st-body'),sheet=$('#st-sheet'),section=$('#st-section');
 let opponentStudy=null,opponentPack='mikanko',rulesDemos=null,openingOdds=null,gloss=null,prac=null,paOpp='toon',pk='hands',pi=0,reveal=false,hint=false,day=0,ext=null,cset='guide',syn=62962630,tipTag='all',data=null,notes=null,loading=null,tab='home',role='all',mu='toon',turn='first',names={},qi=0,answers=[],qmenu=false,qask=false;/* 10 Dec (dot 528 D-3/D-4): the question comes first; the number grid and Restart sit in one menu under it */
 const full=c=>data?.img.full[c]||`art/${c}.jpg`,crop=c=>data?.img.art[c]||full(c);const fc=c=>data?.img.art[c]?'':' st-fc';/* no HD crop: show the full card's artwork box */
 const nm=c=>names[c]||String(c);
 async function ensure(){if(loading)return loading;loading=(async()=>{data=await fetchJson('study/branded.json');
   if(!data){body.innerHTML='<p class="st-empty">The study notes did not load. Check the connection and open Study again.</p>';loading=null;return}
   notes=await fetchJson('study/notes.json');ext=await fetchJson('study/extra.json');prac=await fetchJson('study/practice.json');gloss=await fetchJson('study/glossary.json');openingOdds=await fetchJson('study/opening-odds.json');rulesDemos=await fetchJson('study/rules-demos.json');opponentStudy=await fetchJson('study/opponents-r2.json');
   for(const c of [...data.main,...data.extra])names[c.code]=c.name;
   const lib=await fetchJson('deck-cards.json');const cards=lib?.cards||{};for(const [c,_] of SIDE_CARDS)names[c]=cards[c]?.name||data.sideNotesV10?.[c]?.name||names[c]||String(c);
   for(const [k,v] of Object.entries(cards))names[k]??=v?.name;
   $('#st-sub').textContent=`40 Main · 15 Extra · 15 Side · ${comboList(data).length+(ext?.encyclopedia?.length||0)} combo lines · tap any card`;
   $('.st-hero').style.backgroundImage=`url("${crop(44146295)}")`;render()})();return loading}
 const tag=r=>`<span class="st-tag st-${esc(r)}">${esc(data.roles[r]||r)}</span>`;
 function deckTab(){const roles=ROLE_ORDER.filter(r=>data.main.some(m=>m.role===r));
  const list=data.main.filter(m=>role==='all'||m.role===role).sort((a,b)=>ROLE_ORDER.indexOf(a.role)-ROLE_ORDER.indexOf(b.role));
  return `<p class="st-lead">30 engine cards + 10 flex slots (hand traps). Tap a card for what it does, why it's here and a sensei tip.</p>
<div class="st-chips" role="group" aria-label="Card role"><button type="button" data-role="all" aria-pressed="${role==='all'}">All 40</button>${roles.map(r=>`<button type="button" data-role="${r}" aria-pressed="${role===r}">${esc(data.roles[r])} · ${data.main.filter(m=>m.role===r).reduce((a,m)=>a+m.count,0)}</button>`).join('')}</div>
<div class="st-grid">${list.map(m=>`<button type="button" class="st-tile" data-code="${m.code}"><span class="st-art" style="background-image:url('${esc(crop(m.code))}')"></span><span class="st-tb">${tag(m.role)}<b>${esc(m.name)}</b><small>×${m.count}</small></span></button>`).join('')}</div>`}
 function extraTab(){return `<p class="st-lead">Your 15 Extra Deck cards: what goes in, how you make each one, and its job.</p>
<div class="st-xlist">${data.extra.map(x=>`<button type="button" class="st-x" data-code="${x.code}"><span class="st-xart" style="background-image:url('${esc(crop(x.code))}')"></span><span class="st-tb"><b>${esc(x.name)}${x.count>1?' ×'+x.count:''}</b><small class="st-mats">${esc(x.materials)}</small><span>${esc(x.job)}</span></span></button>`).join('')}</div>`}
 function homeTab(){
  const art=[62962630,44146295,68468459].map(c=>`<img src="${esc(crop(c))}" alt="" decoding="async">`).join('');
  const tiles=[['deck','Card guide','What each card does and why it’s here.'],['side','Matchups','Know what to hold and what to side.'],['practice','Practice','Try a hand, puzzle or board breaker.'],['quiz','Quiz','Check what you remember.']];
  return `<div class="st-home"><header class="st-lapis-hero"><div><span class="st-kicker">BRANDED / STUDY</span><h3>Learn your deck</h3><p>From your first summon to their turn.</p><p class="st-kicker">40 MAIN · 15 EXTRA · 15 SIDE</p></div><span class="st-crest" aria-hidden="true">${art}</span></header>
  <section class="st-lapis-feature" aria-labelledby="st-feature"><span class="st-kicker">START HERE · CORE COMBO</span><h3 id="st-feature">One-card Aluber</h3><p>Follow your starter through to Mirrorjade.</p><div class="st-book-actions"><button type="button" class="st-watch" data-watch="one-card-aluber">▶ Watch the line</button><button type="button" class="st-read" data-read-combo="c-aluber">Read the steps ›</button></div></section>
  <nav class="st-lapis-tiles" aria-label="Ways to study">${tiles.map(([k,h,p])=>`<button type="button" data-go-tab="${k}"><b>${h}</b><span>${p}</span></button>`).join('')}</nav></div>`;
 }
 function comboTab(){const enc=cset==='enc'&&ext?.encyclopedia?.length;
  const live=new Set(BRANDED_ROUTES.filter(r=>!r.skipped).map(r=>r.id));
  const list=enc?ext.encyclopedia.map(c=>({...c,route:live.has(c.route)?c.route:null})):comboList(data);
  return `<p class="st-lead">${enc?'The Combo Encyclopedia: '+ext.encyclopedia.length+' Branded lines, starters first, then two-card and going-second lines.':'Every Branded line in your guide.'} <b>▶ Watch it</b> plays the combo on the real duel field, one captioned step at a time.</p>
<div class="st-chips" role="group" aria-label="Combo list"><button type="button" data-cset="guide" aria-pressed="${!enc}">Your guide · ${comboList(data).length}</button>${ext?.encyclopedia?.length?`<button type="button" data-cset="enc" aria-pressed="${!!enc}">Encyclopedia · ${ext.encyclopedia.length}</button>`:''}</div>
${enc?`<p class="st-scope">${ext.encyclopedia.filter(c=>c.route).length} of ${ext.encyclopedia.length} lines are in Combo Theatre so far.</p>`:''}
<label class="st-book-find">Find a combo <input type="search" class="st-book-search" placeholder="Try Aluber, White Dragon or going second" autocomplete="off"></label><p class="st-book-empty" hidden>No matching lines.</p>
<div class="st-combos st-book">${list.map((c,i)=>`<article class="st-combo" data-combo="${esc(c.id)}" data-find="${esc([c.title,c.belt,c.when].join(' ').toLowerCase())}"><header><span class="st-belt">${esc(c.belt)}</span><h3>${esc(c.title)}</h3><p class="muted">${esc(c.when)}</p></header>
<div class="st-book-actions">${c.route?`<button type="button" class="st-watch" data-watch="${esc(c.route)}">▶ Watch it</button>`:'<span class="muted small">Read only</span>'}</div>
<details class="st-book-line" ${i===0?'open':''}><summary>Read the steps <span aria-hidden="true">· ${c.steps.length}</span></summary>
<ol>${c.steps.map(([codes,t])=>`<li>${codes.length?`<span class="st-mini">${codes.slice(0,3).map(k=>`<button type="button" class="${fc(k)}" data-code="${k}" aria-label="${esc(nm(k))}" style="background-image:url('${esc(crop(k))}')"></button>`).join('')}</span>`:''}<span>${esc(t)}</span></li>`).join('')}</ol>
${c.board?.length?`<p class="st-board"><b>End board:</b> ${c.board.map(k=>`<button type="button" class="st-link" data-code="${k}">${esc(nm(k))}</button>`).join(' · ')}</p>`:''}${c.gy?`<p class="muted">${esc(c.gy)}</p>`:''}
${c.sensei?`<p class="st-sensei"><b>${c.theatreOnly?'Note':'Sensei'}:</b> ${esc(c.sensei)}</p>`:''}
</details></article>`).join('')}</div>`}
 function sideTab(){const m=MATCHUPS.find(x=>x.id===mu),p=m.plans.find(x=>x.turn===turn),cnt=sideCount(p,data.main);
  const row=x=>`<li class="st-io st-${x[0]}"><button type="button" class="st-ioart${fc(x[1])}" data-code="${x[1]}" style="background-image:url('${esc(crop(x[1]))}')" aria-label="${esc(nm(x[1]))}"></button><div><p><span class="st-pill">${x[0]==='in'?'IN':'OUT'} ×${x[2]}</span> <b>${esc(nm(x[1]))}</b></p><p>${esc(x[3])}</p></div></li>`;
  return `<p class="st-lead">${esc(SIDE_PLANS_PENDING||SIDE_INTRO)}</p>
<div class="st-sidecards">${SIDE_CARDS.map(([c,n])=>`<button type="button" class="st-sc" data-code="${c}"><span style="background-image:url('${esc(full(c))}')"></span><small>${esc(nm(c))} ×${n}</small></button>`).join('')}</div>
<div class="st-chips" role="group" aria-label="Matchup">${MATCHUPS.map(x=>`<button type="button" data-mu="${x.id}" aria-pressed="${x.id===mu}">${esc(x.name)}</button>`).join('')}</div>
<div class="st-chips" role="group" aria-label="Turn order next game"><button type="button" data-turn="first" aria-pressed="${turn==='first'}">Going first</button><button type="button" data-turn="second" aria-pressed="${turn==='second'}">Going second</button></div>
${SIDE_PLANS_PENDING?'':`<section class="st-plan"><h3>${esc(m.name)} <span class="muted">· ${esc(m.deck)} · going ${turn}</span></h3><p class="st-headline">${esc(p.headline)}</p>
<p class="st-count ${cnt.ok?'':'st-warn'}">${cnt.ins} in / ${cnt.outs} out · stays 40/15/15${cnt.ok?'':' · CHECK: counts do not match'}</p>
<ul class="st-iolist">${p.io.filter(x=>x[0]==='in').map(row).join('')}${p.io.filter(x=>x[0]==='out').map(row).join('')}</ul></section>`}
${gamePlan()}
<section class="st-remind"><h3>Three reminders before you play</h3>${SIDE_REMINDERS.map(([h,t],i)=>`<p><b>${i+1}. ${esc(h)}</b> ${esc(t)}</p>`).join('')}</section>
<p class="muted small st-credit">These are starting plans. Adjust after you see what your opponent plays.</p>`}
 const mini=k=>`<button type="button" class="${fc(k)}" data-code="${k}" aria-label="${esc(nm(k))}" title="${esc(nm(k))}" style="background-image:url('${esc(crop(k))}')"></button>`;
 const link=k=>`<button type="button" class="st-link" data-code="${k}">${esc(nm(k))}</button>`;
 const noExt='<p class="st-empty">This part did not load. Check the connection and open Study again.</p>';
 function synergyTab(){const S=ext?.synergy;if(!S)return noExt;const g=synergyFor(S,syn),groups=['starter','extender','core','interrupt','extra'];
  const gname={starter:'Starters',extender:'Extenders',core:'Core',interrupt:'Interruptions',extra:'Extra Deck'};
  const row=(e,dir)=>`<li class="${e.core?'st-core':''}"><span class="st-mini">${mini(dir==='out'?e.to:e.from)}</span><span><b>${esc(nm(dir==='out'?e.to:e.from))}</b> <span class="st-kind">${esc(EDGE[e.kind]||e.kind)}</span>${e.core?' <span class="st-ok">main line</span>':''}<br><span class="muted">${esc(e.label)}</span></span></li>`;
  return `<p class="st-lead">How your cards feed each other. Tap a card to see what it gets you and what gets it to you. Gold = part of the main line.</p>
${groups.map(gr=>{const ns=S.nodes.filter(n=>n.group===gr);return ns.length?`<div class="st-syngroup"><h4>${gname[gr]||gr}</h4><div class="st-synrow">${ns.map(n=>`<button type="button" class="st-synnode${fc(n.code)}" data-syn="${n.code}" aria-pressed="${n.code===syn}" aria-label="${esc(nm(n.code))}" title="${esc(nm(n.code))}" style="background-image:url('${esc(crop(n.code))}')"><small>${esc(nm(n.code))}</small></button>`).join('')}</div></div>`:''}).join('')}
<section class="st-plan st-synpanel"><h3 class="st-synhead"><button type="button" class="st-synart${fc(syn)}" data-code="${syn}" aria-label="Card notes: ${esc(nm(syn))}" style="background-image:url('${esc(crop(syn))}')"></button>${link(syn)}</h3>
${g.locks.map(l=>`<p class="st-count st-warn"><b>Lock:</b> ${esc(l.text)}</p>`).join('')}
<h4>What it gets you · ${g.out.length}</h4>${g.out.length?`<ul class="st-synlist">${g.out.map(e=>row(e,'out')).join('')}</ul>`:'<p class="muted">Nothing it fetches on its own: it is a payoff.</p>'}
<h4>What gets it to you · ${g.inn.length}</h4>${g.inn.length?`<ul class="st-synlist">${g.inn.map(e=>row(e,'in')).join('')}</ul>`:'<p class="muted">Nothing in the deck fetches it: draw it.</p>'}</section>
<section class="st-remind"><h3>Summoning locks to remember</h3>${S.locks.map(l=>`<p><b>${esc(nm(l.code))}:</b> ${esc(l.text)}</p>`).join('')}</section>
${CREDIT}`}
 function trapsTab(){const I=ext?.interrupts;if(!I?.length)return noExt;
  return `<p class="st-lead">Your main lines when the opponent has a hand trap: where it hits, what you lose, and how to keep going.</p>
<div class="st-combos">${I.map(i=>{const r=BRANDED_ROUTES.find(x=>x.id===i.id&&!x.skipped);return `<article class="st-combo"><header><span class="st-belt">${esc(i.handTrap)}</span><h3>${esc(r?.title||i.id)}</h3></header>
<p class="st-mini st-minirow">${i.cards.map(mini).join('')}</p>
<h4>Where it hits</h4><p>${esc(i.whenItHits)}</p><h4>What you lose</h4><p>${esc(i.whatYouLose)}</p>
<h4>How to keep going</h4><ul>${i.recover.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
<div class="st-cfoot">${r?`<button type="button" class="st-watch" data-watch="${esc(r.id)}">▶ Watch the clean line</button>`:''}</div></article>`}).join('')}</div>
${CREDIT}`}
 function tipsTab(){const T=ext?.tips;if(!T?.length)return noExt;const list=T.filter(t=>tipTag==='all'||t.tag===tipTag);
  return `<p class="st-lead">${T.length} short reminders. Read them before a duel.</p>
<div class="st-chips" role="group" aria-label="Tip type">${TIP_TAGS.filter(([k])=>k==='all'||T.some(t=>t.tag===k)).map(([k,l])=>`<button type="button" data-tip="${k}" aria-pressed="${tipTag===k}">${l} · ${k==='all'?T.length:T.filter(t=>t.tag===k).length}</button>`).join('')}</div>
<ol class="st-tips">${list.map(t=>`<li><p>${esc(t.text)}</p><p class="st-tipcards"><span class="st-tag">${esc(t.tag)}</span> ${t.cards.map(link).join(' · ')}</p></li>`).join('')}</ol>
${CREDIT}`}
 function gamePlan(id=mu){const g=ext?.matchups?.find(x=>x.id===id);if(!g)return '';const p=g[turn]||{};
  const f=[['plan','Plan'],['holdFor','Hold your hand traps for'],['baitOut','Bait'],['breakers','Board breakers'],['order','Order']].filter(([k])=>p[k]);
  return `<section class="st-plan st-game"><h3>Game plan <span class="muted">· going ${turn}</span></h3><p class="st-headline">${esc(g.bigIdea)}</p>
${f.map(([k,l])=>`<h4>${l}</h4><p>${esc(p[k])}</p>`).join('')}
<h4>Their key cards</h4><p class="muted">${g.theirKeyCards.map(esc).join(' · ')}</p>
<h4>Common mistakes</h4><ul>${g.commonMistakes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${CREDIT}</section>`}
 const pill=t=>`<span class="st-pill">${esc(t)}</span>`;
 const cardsRow=cs=>cs?.length?`<p class="st-mini st-minirow">${cs.map(mini).join('')}</p>`:'';
 /* 4 Dec 17:15: engine-proven play-around lines (dot's RELAY-489 C), one per turn order */
 const paWatch=x=>{const id='pr-pa-'+x.id+(turn==='first'?'-1st':'-2nd');return PR_SET.has(id)?`<p class="st-cfoot"><button type="button" class="st-watch" data-watch="${esc(id)}">▶ Watch it played around</button></p>`:''};
 function glossTab(){if(!gloss?.length)return noExt;const code=n=>Object.keys(names).find(k=>names[k]===n);
  const list=[...gloss].sort((a,b)=>a.term.localeCompare(b.term));let letter='';
  return `<p class="st-lead">Every word this lab uses, in plain English, with an example from your own deck. Type to filter.</p>
<input type="search" class="st-gq" placeholder="Find a word (e.g. chain, banish, hand trap)" aria-label="Find a word in the glossary">
<dl class="st-gloss">${list.map(x=>{const L=x.term[0].toUpperCase(),head=L!==letter?(letter=L,`<dt class="st-gletter" data-gl="${esc(L)}">${esc(L)}</dt>`):'';const k=x.card&&code(x.card);
   return `${head}<div class="st-gterm" data-key="${esc((x.term+' '+x.plain).toLowerCase())}"><dt>${esc(x.term)}</dt><dd><p>${esc(x.plain)}</p>${x.example?`<p class="muted"><b>Example:</b> ${esc(x.example)}</p>`:''}${k?`<p>${link(k)}</p>`:''}</dd></div>`}).join('')}</dl>
<p class="st-gnone muted" hidden>No word matches that yet.</p>${CREDIT}`}
 function playTab(){const P=prac?.playAround;if(!P?.length)return noExt;const list=P.filter(x=>x.opponent===paOpp).sort((a,b)=>b.severity-a.severity);const sev=['','Annoying','Dangerous','Can end your turn'];
  return `<p class="st-lead">The cards and plays from each opponent that hurt Branded most, and how to play around them. Pick a deck and turn order.</p>
<div class="st-chips" role="group" aria-label="Opponent deck">${Object.entries(OPP).map(([k,n])=>`<button type="button" data-pa="${k}" aria-pressed="${k===paOpp}">${esc(n)} · ${P.filter(x=>x.opponent===k).length}</button>`).join('')}</div>
<div class="st-chips" role="group" aria-label="Turn order"><button type="button" data-turn="first" aria-pressed="${turn==='first'}">Going first</button><button type="button" data-turn="second" aria-pressed="${turn==='second'}">Going second</button><button type="button" class="st-tothreats" data-threats>↓ Jump to threats</button></div>
${gamePlan(paOpp)}<div class="st-combos" id="st-threats" tabindex="-1" aria-label="Threats">${list.map(x=>{const t=x[turn]||{};return `<article class="st-combo st-sev${x.severity}"><header><span class="st-belt">${esc(sev[x.severity]||'')}</span><h3>${esc(x.card)}</h3><p>${esc(x.threat)}</p></header>
<h4>How to play around it · going ${turn}</h4><p>${esc(t.howTo)}</p>${t.bait?`<h4>Bait it with</h4><p>${esc(t.bait)}</p>`:''}${t.hold?`<h4>Hold back</h4><p>${esc(t.hold)}</p>`:''}
<h4>The tell</h4><p>${esc(x.tell)}</p><h4>If it lands anyway</h4><p>${esc(x.ifItLands)}</p>${paWatch(x)}
${x.sideAnswer?.filter(([c])=>SIDE_CARDS.some(([k])=>k===c)).length?`<p class="st-board"><b>Side answer:</b> ${x.sideAnswer.filter(([c])=>SIDE_CARDS.some(([k])=>k===c)).map(([c,n])=>link(c)+(n>1?' ×'+n:'')).join(' · ')}</p>`:''}${cardsRow(x.cards)}</article>`}).join('')}</div>
${CREDIT}`}
 const showBtns=()=>`<div class="st-qnav"><button type="button" data-pstep="-1" ${pi===0?'disabled':''}>‹ Back</button>${reveal?'':'<button type="button" class="st-watch" data-reveal>Show answer</button>'}<button type="button" ${reveal?'class="st-watch"':''} data-pstep="1" ${pi===(prac[pk].length-1)?'disabled':''}>Next ›</button></div>`;
 const ol=a=>`<ol>${(a||[]).map(x=>`<li>${esc(String(x).replace(/^\d+\.\s*/,''))}</li>`).join('')}</ol>`;
 const field=f=>[...(f.monsters||[]).map(m=>m.code?nm(m.code)+(m.pos&&m.pos!=='atk'?' ('+m.pos+')':''):m.name+(m.pos&&m.pos!=='atk'?' ('+m.pos+')':'')),...(f.spellTrap||[]).map(c=>(c.code?nm(c.code):c.name)+(c.set?' (Set)':'')),...(f.field?[typeof f.field==='number'?nm(f.field):f.field]:[])];
 function practiceItem(x){
  if(pk==='hands')return {q:`<p class="st-headline">${x.postSide?pill('Game 2/3, after siding')+' ':''}${x.first?'Going first':'Going second'}. What's your line?</p>${cardsRow(x.hand)}${x.draw?`<p class="muted">Draw: ${link(x.draw)}</p>`:''}`,
   a:`<p>${pill(x.rating)} ${esc(x.bestLine)}</p>${ol(x.steps)}${x.endBoard?.length?`<p class="st-board"><b>End board:</b> ${x.endBoard.map(link).join(' · ')}</p>`:''}<h4>If it goes wrong</h4><p>${esc(x.backup)}</p><h4>Hold</h4><p>${esc(x.hold)}</p>`};
  if(pk==='puzzles'){const y=x.you||{},t=x.them||{};return {q:`<p>${pill(['','★','★★','★★★'][x.difficulty]||'')} ${pill(x.goal)} vs ${esc(OPP[x.opponent]||x.opponent)} · ${esc(x.turn==='theirs'?'their turn':'your turn')}, ${esc(x.phase)} · LP ${x.lp?.you??8000} / ${x.lp?.them??8000}</p>
<p class="st-headline">${esc(x.prompt)}</p><h4>Your hand</h4>${cardsRow(y.hand)}${field(y).length?`<p><b>Your field:</b> ${field(y).map(esc).join(' · ')}</p>`:''}${y.gy?.length?`<p><b>Your GY:</b> ${y.gy.map(link).join(' · ')}</p>`:''}
<h4>Their side</h4><p><b>Field:</b> ${field(t).map(esc).join(' · ')||'empty'} · <b>Hand:</b> ${esc(Array.isArray(t.hand)?t.hand.join(', '):t.hand)}</p>${t.gy?.length?`<p class="muted">GY: ${t.gy.map(esc).join(' · ')}</p>`:''}${x.usedThisTurn?.length?`<p class="muted">Already used: ${x.usedThisTurn.map(esc).join(', ')}</p>`:''}
${hint?`<p class="st-sensei"><b>Hint:</b> ${esc(x.hint)}</p>`:reveal?'':'<p><button type="button" data-hint class="st-link">Need a hint?</button></p>'}`,
   a:`${ol(x.solution)}<p class="st-sensei"><b>Key idea:</b> ${esc(x.why)}</p>${(x.wrongTries||[]).map(w=>`<p><b>Tempting:</b> ${esc(w.try)} <span class="muted">— ${esc(w.fails)}</span></p>`).join('')}`}}
  if(pk==='drills'){const b=x.board||{},sd=x.afterSide||{},io=(a,w)=>a?.length?`<b>${w}:</b> `+a.map(([c,n])=>link(c)+' ×'+n).join(' · '):'';return {q:`<p class="st-headline">Going second vs ${esc(OPP[x.opponent]||x.opponent)}. How do you break this?</p><p><b>Monsters:</b> ${(b.monsters||[]).map(esc).join(' · ')||'none'}</p><p><b>Spells/Traps:</b> ${(b.spellTrap||[]).map(esc).join(' · ')||'none'} · <b>Hand:</b> ${esc(b.hand)}</p>`,
   a:`<h4>What actually stops you</h4><ul>${(x.stoppers||[]).map(s=>`<li><b>${esc(s.card)}:</b> ${esc(s.stops)}</li>`).join('')}</ul><h4>Main Deck only</h4><p>${esc(x.mainOnly?.plan)}</p>${ol(x.mainOnly?.order)}${x.afterSideRetired?'<h4>After siding</h4><p class="muted">This after-side line used your old Side Deck, so it is hidden until it is rewritten for the new one.</p>':`<h4>After siding</h4><p>${io(sd.in,'In')} ${io(sd.out,'Out')}</p><p>${esc(sd.plan)}</p>${ol(sd.order)}`}<h4>Keep for their next turn</h4><p>${esc(x.keepForNextTurn)}</p>`}}
  if(pk==='choke')return {q:`<p class="st-headline">${esc(OPP[x.opponent]||x.opponent)} opens with this hand. Where do you use your hand trap?</p><p>${(x.hand||[]).map(esc).join(' · ')}</p>`,
   a:`<h4>Their line</h4>${ol(x.theirLine)}<h4>The choke point</h4><p><b>${esc(x.choke?.use)}</b> at ${esc(x.choke?.when)}.</p><p class="muted">After it: ${esc(x.choke?.after)}</p><h4>Tempting but worse</h4><p><b>${esc(x.wrong?.when)}</b> ${esc(x.wrong?.why)}</p><h4>Droll or Fuwalos?</h4><p>${esc(x.drollFuwalos)}</p>`};
  if(pk==='siderow'){const [mid,tt]=String(x.answer).split(':'),m=MATCHUPS.find(z=>z.id===mid),pl=m?.plans.find(z=>z.turn===tt);
   const io=pl?`<ul class="st-iolist st-iomini">${pl.io.map(r=>`<li><span class="st-pill">${r[0]==='in'?'IN':'OUT'} ×${r[2]}</span> ${link(r[1])}</li>`).join('')}</ul>`:'';
   return {q:`<p class="st-headline">Game 2/3 vs ${esc(OPP[x.matchup]||x.matchup)} · you go ${esc(x.turn)}. Which Side row do you use?</p><ul>${(x.saw||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ul><p class="muted">Think about which cards come in and out, then check.</p>`,
    a:`<p>${pill(m?m.name+' · going '+tt:x.answer)} ${esc(pl?.headline||'')}</p>${io}<p class="st-sensei"><b>Why:</b> ${esc(x.why)}</p>`}}
  if(pk==='synchro')return {q:`<p class="st-headline">Level 8 Synchro: Ecclesia and the Dark Dragon, The Three Champions of Swordsoul, or neither?</p><ul>${(x.saw||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${pi===0&&prac.synchroIntro?`<p class="muted small">${esc(prac.synchroIntro)}</p>`:''}`,
   a:`<p>${pill(x.answer)} ${esc(x.advice)}</p><p class="st-sensei"><b>Trade-off:</b> ${esc(x.tradeoff)}</p>`};/* 4 Dec: dot's Synchro decision guide (RELAY-471 Part A) */
  return {q:`<p class="st-headline">${esc(x.board)}</p><p><b>You're tempted to:</b> ${esc(x.wrong)}</p><p class="muted">What's wrong with that, and what's better?</p>${cardsRow(x.cards)}`,a:`<p>${esc(x.why)}</p><p class="st-sensei"><b>Better:</b> ${esc(x.right)}</p>`}}
 const PR_PREFIX={hands:'pr-hand-',choke:'pr-choke-',drills:'pr-drill-',puzzles:'pr-puz-',mistakes:'pr-mis-',siderow:'pr-side-',synchro:'pr-syn-'},PR_SET=new Set(PRACTICE_IDS);
 const watchAnswer=x=>{const id=PR_PREFIX[pk]&&PR_PREFIX[pk]+x.id;return id&&PR_SET.has(id)?`<p class="st-cfoot"><button type="button" class="st-watch" data-watch="${esc(id)}">▶ Watch the answer</button></p>`:''};
 function practiceTab(){if(!prac)return noExt;const L=prac[pk];if(!L?.length)return noExt;pi=Math.min(pi,L.length-1);const x=L[pi],it=practiceItem(x);
  return `<p class="st-lead">Try it yourself first, then tap <b>Show answer</b>. Nothing is saved.</p>
<div class="st-chips" role="group" aria-label="Practice type">${PKINDS.map(([k,l])=>`<button type="button" data-pk="${k}" aria-pressed="${k===pk}">${l} · ${prac[k]?.length||0}</button>`).join('')}</div>
<div class="st-qbar"><span title="${esc(x.id)}">${pi+1} of ${L.length}</span></div>
<section class="st-q st-prac">${it.q}${reveal?`<div class="st-answer">${it.a}${watchAnswer(x)}</div>`:''}${showBtns()}</section>
${CREDIT}`}
 function pathTab(){const P=prac?.path;if(!P?.length)return noExt;const d=P[day];
  const go=s=>{if(s.what==='study'&&PATH_TAB[s.ref])return `<button type="button" class="st-link" data-go-tab="${PATH_TAB[s.ref]}">Open ${esc(s.ref)}</button>`;
   if(s.what==='theatre'&&BRANDED_ROUTES.some(r=>r.id===s.ref))return `<button type="button" class="st-link" data-watch="${esc(s.ref)}">▶ Watch ${esc(BRANDED_ROUTES.find(r=>r.id===s.ref).title)}</button>`;
   if(s.what==='quiz')return `<button type="button" class="st-link" data-go-quiz="${Number(s.ref)-1}">Quiz question ${esc(s.ref)}</button>`;
   const k=PATH_KIND[s.what];if(k){const i=prac[k]?.findIndex(x=>x.id===s.ref);if(i>=0)return `<button type="button" class="st-link" data-go-prac="${k}:${i}">Open ${esc(PATH_LABEL[s.ref]||s.ref)}</button>`}
   if(s.what==='theatre')return `${esc(s.ref)} <span class="muted">(not in Combo Theatre yet)</span>`;
   if(s.what==='duel')return `<span class="muted">Close Study and start a duel: Branded vs ${esc(OPP[s.ref]||s.ref)}.</span>`;return esc(s.ref)};
  return `<p class="st-lead">Seven 25-minute sessions, from the main line to piloting against Toon, Blue-Eyes and Kashtira. Tap a step to open it.</p>
<div class="st-chips" role="group" aria-label="Day">${P.map((x,i)=>`<button type="button" data-day="${i}" aria-pressed="${i===day}">Day ${x.day}</button>`).join('')}</div>
<section class="st-plan"><h3>Day ${d.day}: ${esc(d.goal)}</h3><ol class="st-pathsteps">${d.steps.map(s=>`<li><span class="st-pill">${s.minutes} min</span> ${go(s)}<br><span class="muted">${esc(s.note)}</span></li>`).join('')}</ol>
<h4>Check yourself</h4><ol>${d.check.map(c=>`<li>${esc(c)}</li>`).join('')}</ol><p class="st-sensei"><b>If you're stuck:</b> ${esc(d.ifStuck)}</p></section>
${CREDIT}`}
 const noNotes='<p class="st-empty">These notes did not load. Check the connection and open Study again.</p>';
 /* notes.json html is pre-escaped at build time (see header note) */
 function notesTab(k,intro){const n=notes?.[k];if(!n)return noNotes;
  return `<p class="st-lead">${intro}</p><p class="st-scope">${n.lead}</p><div class="st-md">${n.html}</div>${k==='rules'&&rulesDemos?.routes?.length?`<section class="st-plan"><h3>Watch a rule on the field</h3><ul>${rulesDemos.routes.map(r=>`<li><button type="button" class="st-link" data-watch="${esc(r.id)}">▶ ${esc(r.title)}</button><p>${esc(r.lesson)}</p></li>`).join('')}</ul></section>`:''}${CREDIT}`}
 function quizTab(){const Q=notes?.quiz;if(!Q?.length)return noNotes;const q=Q[qi],a=answers[qi],sc=quizScore(Q,answers);
  const letter=i=>String.fromCharCode(65+i);
  return `${sc.done?'':`<p class="st-lead">${Q.length} short scenarios from your own deck. Pick the best play; you'll see why each answer is right or wrong.</p>`}
<div class="st-qbar"><span>Question ${qi+1} of ${Q.length} · <span class="st-qsec">${esc(q.section)}</span></span><span class="st-qscore" aria-live="polite">${sc.right} / ${sc.done} right</span></div>
<section class="st-q"><p class="st-qtext" tabindex="-1">${esc(q.q)}</p><div class="st-qchoices">${q.choices.map((c,i)=>{const st=a==null?'':i===q.best?' st-right':i===a?' st-wrong':' st-dim';
  return `<button type="button" class="st-qc${st}" data-qa="${i}" ${a!=null?'aria-disabled="true"':''}><b>${letter(i)}</b><span>${esc(c)}${a!=null?`<small>${esc(i===q.best?q.why:q.wrong[i])}</small>`:''}</span></button>`}).join('')}</div>
${a!=null?`<p class="st-qres ${a===q.best?'ok':'no'}">${a===q.best?'Right!':'Not quite.'} Best: ${letter(q.best)}. ${esc(q.why)}</p>${q.src?.length?`<p class="muted small">Sources: ${q.src.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>`).join(' · ')}</p>`:''}`:''}
<div class="st-qnav"><button type="button" data-qstep="-1" ${qi===0?'disabled':''}>‹ Back</button><button type="button" class="st-watch" data-qstep="1" ${qi===Q.length-1?'disabled':''}>Next ›</button></div></section>
<details class="st-qjump"${qmenu?' open':''}><summary>Jump to a question${sc.done?' or restart':''}</summary>${sc.done?`<div class="st-qrestart">${qask?`<p>Clear your ${sc.done===1?'answer':sc.done+' answers'} and go back to question 1?</p><button type="button" data-qreset="yes">Yes, restart</button><button type="button" data-qreset="no">Keep my answers</button>`:'<button type="button" data-qreset="ask">Restart quiz</button>'}</div>`:''}<div class="st-qdots" role="group" aria-label="Jump to question">${Q.map((x,i)=>`<button type="button" data-qi="${i}" aria-label="Question ${i+1}${answers[i]==null?'':answers[i]===x.best?', right':', wrong'}" aria-current="${i===qi}" class="${answers[i]==null?'':answers[i]===x.best?'ok':'no'}">${i+1}</button>`).join('')}</div></details>
${CREDIT}`}
 function oddsTab(){const d=openingOdds;if(!d?.rows?.length)return noNotes;
  const games=d.rows.filter(r=>r.list==='game1');
  const side=d.rows.filter(r=>r.list==='postSide'&&r.matchesPlanDirection);
  const pct=(r,k)=>Number(r.percent[k]).toFixed(1)+'%';
  const row=r=>`<li><b>${esc(r.list==='game1'?'Game 1':OPP[r.vs]+' after siding')} · ${r.handCards===5?'Opening five':'Six cards after first draw'}</b><br>Core starter ${pct(r,'coreStarter')}; no main combo start ${pct(r,'engineLineBrick')}; at least one hand trap ${pct(r,'handTrap')}.</li>`;
  return `<p class="st-lead">How often Branded opens a starter or an answer.</p><p class="st-scope">${esc(d.sampleDefinition)} Counts describe this list, not guaranteed plays.</p>
<section class="st-plan"><h3>Game 1</h3><ul>${games.map(row).join('')}</ul><h3>After siding</h3><ul>${side.map(row).join('')}</ul><p><b>What counts:</b> ${esc(d.brickDefinition)}</p><ul>${d.takeaways.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>`;}
 function opponentsTab(){
  const all=opponentStudy?.matchups||[];if(!all.length)return '<p class="st-empty">Opponent notes did not load. Open Study again in a moment.</p>';
  const g=all.find(x=>x.id===opponentPack)||all[0], list=a=>(a||[]).map(esc).join(' · ');
  /* 5 Dec: dot + Seto RELAY-508 Part 7 - show the version of the notes/boards that fits the active banlist (19 Oct hides 8 notes, swaps Luna board 6) */
  const bl=document.getElementById('banlist')?.value||'tcg-2026-10-19',boards=g.boards.map(b=>b.oct&&bl==='tcg-2026-10-19'?b.oct:b),cards=g.cards.filter(c=>!(c.hideIn||[]).includes(bl));
  const watch=(id,label)=>id? `<button type="button" class="st-watch" data-watch="${esc(id)}">▶ ${esc(label)}</button>`:'';
  return `<p class="st-lead">Learn how their first board works, then watch a Branded answer.</p>
<div class="st-chips" role="group" aria-label="Opponent deck">${all.map(x=>`<button type="button" data-opp-pack="${esc(x.id)}" aria-pressed="${x.id===g.id}">${esc(x.name)}</button>`).join('')}</div>
<section class="st-plan"><h3>${esc(g.name)}</h3><p>${esc(g.bigIdea)}</p>${g.variantNote?`<p class="muted">${esc(g.variantNote)}</p>`:''}
${g.first?`<h4>Going first</h4><p>${esc(g.first.plan)}</p>${g.first.holdFor?`<p><b>Hold for:</b> ${esc(g.first.holdFor)}</p>`:''}${g.first.baitOut?`<p><b>Bait:</b> ${esc(g.first.baitOut)}</p>`:''}`:''}${g.second?`<h4>Going second</h4><p>${esc(g.second.plan)}</p>${g.second.breakers?`<p><b>Breakers:</b> ${esc(g.second.breakers)}</p>`:''}${g.second.order?`<p><b>Order:</b> ${esc(g.second.order)}</p>`:''}`:''}
<h4>Cards to respect</h4><ul>${g.threats.map(x=>`<li><b>${esc(x.card)}:</b> ${esc(x.why)}</li>`).join('')}</ul>
<h4>Mistakes to avoid</h4><ul>${g.commonMistakes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
<h4>Example opening boards</h4><p class="muted">${esc(opponentStudy.notes)} Open a board to watch their opening and the Branded answer.</p>
${boards.map(b=>`<details><summary>${esc(b.title)}</summary><p>${esc(b.read)}</p>${b.monsters.length?`<p>Monsters: ${list(b.monsters)}</p>`:''}${b.faceUp.length?`<p>Face-up back row: ${list(b.faceUp)}</p>`:''}${b.set.length?`<p>Set in this example: ${list(b.set)}</p>`:''}<div class="st-cfoot">${watch(b.routeId,'Watch their opening')} ${watch(b.breakerId,'Watch the Branded answer')}</div></details>`).join('')}
<h4>Card notes</h4><p class="muted">${cards.length} cards in the registered list.</p>
${cards.map(c=>`<details><summary>${esc(c.card)}</summary><p class="muted">${esc(c.role)} · Threat level: ${['Low','Limited','Watch','High'][c.dangerToBranded]}</p><p>${esc(c.what)}</p>${c.tell?`<p><b>What to look for:</b> ${esc(c.tell)}</p>`:''}${c.answer?`<p><b>Branded answer:</b> ${esc(c.answer)}</p>`:''}</details>`).join('')}</section>`
 }
 function render(){section.value=tab;if(!data)return;dlg.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));
  dlg.dataset.studyPage=tab;body.innerHTML=tab==='home'?homeTab():tab==='deck'?deckTab():tab==='extra'?extraTab():tab==='combos'?comboTab():tab==='synergy'?synergyTab():tab==='traps'?trapsTab():tab==='tips'?tipsTab():tab==='play'?playTab():tab==='opponents'?opponentsTab():tab==='practice'?practiceTab():tab==='path'?pathTab():tab==='glossary'?glossTab():tab==='costs'?notesTab('costs','What to pitch when Albaz, Lubellion, Super Polymerization, Opening or High Spirits asks for a discard, and what to keep.'):tab==='rules'?notesTab('rules','Twelve rules your Branded turns lean on, one at a time, each with an example from your own cards.'):tab==='quiz'?quizTab():tab==='odds'?oddsTab():sideTab()}
 let sheetOrigin=null;
 function openSheet(code,origin){sheetOrigin=origin;const m=data.main.find(x=>x.code===code),x=data.extra.find(y=>y.code===code),s=data.sideNotesV10?.[code];
  const side=SIDE_CARDS.find(([c])=>c===code);
  let h=`<button type="button" class="st-sclose" data-sheet-close aria-label="Close card notes">×</button><div class="st-sgrid"><img src="${esc(full(code))}" alt="${esc(nm(code))}" loading="lazy"><div>`;
  if(m)h+=`${tag(m.role)}<h3>${esc(m.name)}</h3><p class="muted">${esc(m.typeline)} · ×${m.count}</p><h4>What it does</h4><p>${esc(m.does)}</p><h4>Why you play it</h4><p>${esc(m.why)}</p><h4>Sensei tip</h4><p class="st-sensei">${esc(m.tip)}</p>`;
  else if(x)h+=`<span class="st-tag st-extra">Extra Deck</span><h3>${esc(x.name)}${x.count>1?' ×'+x.count:''}</h3><p class="muted">Materials: ${esc(x.materials)}</p><h4>How you make it</h4><p>${esc(x.made)}</p><h4>What it does</h4><p>${esc(x.does)}</p><h4>Its job</h4><p>${esc(x.job)}</p><h4>Sensei tip</h4><p class="st-sensei">${esc(x.tip)}</p>`;
  else{h+=`<span class="st-tag st-side">${side?'Side Deck':'Card'}</span><h3>${esc(nm(code))}${side&&side[1]>1?' ×'+side[1]:''}</h3>`;
   const uses=MATCHUPS.flatMap(mm=>mm.plans.flatMap(p=>p.io.filter(i=>i[1]===code).map(i=>`<li><b>${esc(mm.name)}, going ${p.turn}:</b> ${i[0]==='in'?'IN':'OUT'} ×${i[2]}. ${esc(i[3])}</li>`)));
   if(uses.length&&!SIDE_PLANS_PENDING)h+=`<h4>In your side plans</h4><ul class="st-uses">${uses.join('')}</ul>`;
   const sn=data.sideNotes?.[code];if(sn){h+=`<h4>What it does</h4><p>${esc(sn.does)}</p><h4>Why it's in your Side</h4><p>${esc(sn.why)}</p><h4>Sensei tip</h4><p class="st-sensei">${esc(sn.tip)}</p>`}
   else if(s)h+=`<h4>Sensei tip (v10)</h4><p class="st-sensei">${esc(s.watch)}</p>`}
  h+=`<p><button type="button" class="st-official" data-card="${code}">Official card text</button></p></div></div>`;
  sheet.innerHTML=h;sheet.hidden=false;sheet.scrollTop=0;sheet.querySelector('[data-sheet-close]').focus({preventScroll:true})}
 const closeSheet=(restore=false)=>{sheet.hidden=true;sheet.innerHTML='';if(restore&&sheetOrigin?.isConnected)sheetOrigin.focus({preventScroll:true});sheetOrigin=null};
 function changeTab(key){if(!TABS.some(([k])=>k===key))return;tab=key;closeSheet();render();body.scrollTop=0}
 section.addEventListener('change',()=>changeTab(section.value));
 /* glossary filter: hides non-matching terms in place, so the search box keeps focus */
 dlg.addEventListener('input',e=>{const f=e.target.closest?.('.st-book-search');if(f){const q=f.value.toLowerCase().trim();let n=0;dlg.querySelectorAll('[data-find]').forEach(el=>{el.hidden=!q.split(/\s+/).every(w=>el.dataset.find.includes(w));if(!el.hidden)n++});dlg.querySelector('.st-book-empty').hidden=!!n;return}const q=e.target.closest?.('.st-gq');if(!q)return;const v=q.value.trim().toLowerCase();let n=0;
  dlg.querySelectorAll('.st-gterm').forEach(el=>{const on=!v||el.dataset.key.includes(v);el.hidden=!on;if(on)n++});
  dlg.querySelectorAll('.st-gletter').forEach(h=>{let x=h.nextElementSibling,any=false;while(x&&!x.classList.contains('st-gletter')){if(!x.hidden)any=true;x=x.nextElementSibling}h.hidden=!any});
  const none=dlg.querySelector('.st-gnone');if(none)none.hidden=n>0});
 dlg.addEventListener('click',e=>{const t=e.target;
  if(t===dlg){close();return}
  if(t.closest?.('[data-sheet-close]')){closeSheet(true);return}
  if(t.closest?.('[data-card]'))return;/* app.mjs opens the official dossier */
  const tb=t.closest?.('[data-tab]');if(tb){changeTab(tb.dataset.tab);return}
  const pa=t.closest?.('[data-pa]');if(pa){paOpp=pa.dataset.pa;render();return}
  if(t.closest?.('[data-threats]')){const l=body.querySelector('#st-threats');l?.scrollIntoView({block:'start'});l?.focus({preventScroll:true});return}
  const pkb=t.closest?.('[data-pk]');if(pkb){pk=pkb.dataset.pk;pi=0;reveal=hint=false;render();return}
  const ps=t.closest?.('[data-pstep]');if(ps){pi=Math.max(0,pi+Number(ps.dataset.pstep));reveal=hint=false;render();body.scrollTop=0;return}
  if(t.closest?.('[data-reveal]')){reveal=true;render();return}
  if(t.closest?.('[data-hint]')){hint=true;render();return}
  const dy=t.closest?.('[data-day]');if(dy){day=Number(dy.dataset.day);render();return}
  const rd=t.closest?.('[data-read-combo]');if(rd){cset='guide';changeTab('combos');const card=body.querySelector('[data-combo="c-aluber"]');if(card){card.querySelector('details').open=true;card.scrollIntoView({block:'nearest'});card.querySelector('summary').focus({preventScroll:true})}return}
  const gt=t.closest?.('[data-go-tab]');if(gt){changeTab(gt.dataset.goTab);return}
  const gq=t.closest?.('[data-go-quiz]');if(gq){tab='quiz';qi=Math.max(0,Number(gq.dataset.goQuiz));render();body.scrollTop=0;return}
  const gp=t.closest?.('[data-go-prac]');if(gp){const [k,i]=gp.dataset.goPrac.split(':');tab='practice';pk=k;pi=Number(i);reveal=hint=false;render();body.scrollTop=0;return}
  const cs=t.closest?.('[data-cset]');if(cs){cset=cs.dataset.cset;render();return}
  const sy=t.closest?.('[data-syn]');if(sy){syn=Number(sy.dataset.syn);render();body.querySelector('.st-synpanel')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  const tt=t.closest?.('[data-tip]');if(tt){tipTag=tt.dataset.tip;render();return}
  const r=t.closest?.('[data-role]');if(r){role=r.dataset.role;render();return}
  const m=t.closest?.('[data-mu]');if(m){mu=m.dataset.mu;render();return}
  const tu=t.closest?.('[data-turn]');if(tu){turn=tu.dataset.turn;render();return}
  const qa=t.closest?.('[data-qa]');if(qa){if(answers[qi]==null){qmenu=qask=false;answers[qi]=Number(qa.dataset.qa);render()}return}
  const qs=t.closest?.('[data-qstep]');if(qs){qmenu=qask=false;qi=Math.max(0,Math.min((notes?.quiz?.length||1)-1,qi+Number(qs.dataset.qstep)));render();body.scrollTop=0;return}
  const qd=t.closest?.('[data-qi]');if(qd){qi=Number(qd.dataset.qi);qmenu=qask=false;render();body.scrollTop=0;body.querySelector('.st-qtext')?.focus({preventScroll:true});return}
  const qr=t.closest?.('[data-qreset]');if(qr){const k=qr.dataset.qreset;if(k==='yes'){answers=[];qi=0;qmenu=qask=false;render();body.scrollTop=0;body.querySelector('.st-qtext')?.focus({preventScroll:true});return}qmenu=true;qask=k==='ask';render();const f=body.querySelector(qask?'[data-qreset=no]':'[data-qreset=ask]');f?.scrollIntoView({block:'nearest'});f?.focus({preventScroll:true});return}
  const opp=t.closest?.('[data-opp-pack]');if(opp){opponentPack=opp.dataset.oppPack;render();dlg.querySelector('[data-opp-pack][aria-pressed="true"]')?.focus();return}
  const w=t.closest?.('[data-watch]');if(w){if(theatre?.launch){const at=body.scrollTop;close();if(theatre.launch(null,w.dataset.watch,'study'))back={at,el:w};else open()}return}
  const c=t.closest?.('[data-code]');if(c){openSheet(Number(c.dataset.code),c);return}});
 dlg.addEventListener('cancel',e=>{if(!sheet.hidden){e.preventDefault();closeSheet(true)}});
 /* 9 Dec (Seto RELAY-526 D-1 / dot 528): Chrome lets a second Escape skip a cancelled 'cancel' and close the dialog, so repeated Escape left Study.
    Escape with a card note open is handled here, before the dialog sees it: it only closes the note. Escape with no note still exits Study. */
 dlg.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden){e.preventDefault();e.stopPropagation();closeSheet(true)}},true);
 const close=()=>{closeSheet();try{dlg.close()}catch{dlg.removeAttribute('open')}};$('#st-close').onclick=close;
 function open(opts={}){if(!dlg.open){try{dlg.showModal()}catch{dlg.setAttribute('open','')}}if(data){if(opts.tab)changeTab(opts.tab);return}if(opts.tab)tab=opts.tab;ensure().then(render)}
 /* 10 Dec (dot 528 D-2): Exit from a replay that Study opened comes back to the same place in Study. A replay opened from the Theatre keeps its own exit. */
 let back=null;document.addEventListener('ddl-theatre-exit',e=>{const b=back;back=null;if(!b||e.detail?.from!=='study')return;open();body.scrollTop=b.at;if(b.el.isConnected)b.el.focus({preventScroll:true})});
 const btn=document.createElement('button');btn.type='button';btn.id='study-open';btn.className='quiet binder-open study-open';btn.innerHTML='<span aria-hidden="true">✦</span> Study';btn.onclick=()=>open();
 const anchor=document.getElementById('theatre-open')||document.getElementById('binder-open')||document.querySelector('header.topbar #sound');if(anchor)anchor.before(btn);
 return {open,close,dialog:dlg}}
