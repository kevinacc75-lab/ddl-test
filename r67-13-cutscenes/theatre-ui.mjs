// M2 Combo Theatre (Claude, 2 Dec 2026). Pick a deck > pick a combo > watch it on the real duel field, one captioned step
// at a time, with Back / Next / Pause / Replay. The worker plays the recorded route on the rules engine (combo-theatre.mjs)
// and pauses after each step; this file is only the picker and the caption bar. It drives the app's own buttons (#start,
// #pause, #new) and the journal rewind, so app.mjs keeps its own duel logic.
import {NEXT_SHORT} from './theatre/next-short.mjs';
import {BRANDED_ROUTES} from './theatre/routes-branded.mjs';
import KEY_MOMENTS from './theatre/routes-keymoments.mjs';import LUNA_OCT from './theatre/routes-luna-oct.mjs';/* 5 Dec: 19 Oct-legal Luna board 6 + answer (dot, Seto Part 7) *//* 4 Dec 21:30: dot's RELAY-500 Package 2 */
import OTHER_ROUTES from './theatre/routes-other.mjs';import OTHER_T1 from './theatre/routes-other-t1.mjs';/* 4 Dec 19:50: dot's RELAY-497 Part 5 */import INT_ROUTES from './theatre/routes-branded-int.mjs';import SECOND_ROUTES from './theatre/routes-branded-second.mjs';/* 4 Dec: dot's RELAY-482, re-run by Claude */
/* dot's `skipped` fields are test notes for Claude, not setup lines for the player, so the Combos page doesn't show them (kept as devNote). */
import BASE_SETUP from './theatre/setup-dot.mjs';import RULE_SETUP from './theatre/setup-rules.mjs';import RULE_ROUTES from './theatre/routes-rules.mjs';import PRACTICE_ROUTES from './theatre/routes-practice.mjs';import DOJO_MORE from './theatre/routes-dojo-more.mjs';import X477_ROUTES from './theatre/routes-x477.mjs';/* 4 Dec 16:50: dot's RELAY-486 (re-run 395/395; only routes with an end-board check) */import DOJO_ROUTES from './theatre/routes-dojo-beginner.mjs';/* 4 Dec: dot's RELAY-485 */
import {PRACTICE_489,DOJO_489,OPP_T1 as OPP_T1_A} from './theatre/routes-d489.mjs';import {PRACTICE_49X,OPP_T1_49X} from './theatre/routes-d49x.mjs';/* 4 Dec 18:30: RELAY-491 A + RELAY-493 B (re-run by Claude) */
import {OPP_T1 as OPP_T1_R2} from './theatre/routes-opponents-r2.mjs';/* 4 Dec 21:30: dot's RELAY-500 Package 2 - 72 opponent openings + Branded answers for the other five decks */
const t1key=r=>{const m=r.id.match(/-t1-(\d+)(-break)?$/);return m?Number(m[1])*2+(m[2]?1:0):0};const OPP_T1=[...OPP_T1_A,...OPP_T1_49X,...OPP_T1_R2].sort((x,y)=>x.id.split('-t1-')[0].localeCompare(y.id.split('-t1-')[0])||t1key(x)-t1key(y));/* 4 Dec 17:15: dot's RELAY-489 (re-run by Claude; only routes that pass with an end-board check) */
/* 4 Dec 15:40: the player sees dot's setup line instead (RELAY-485). */
const SETUP={...BASE_SETUP,...RULE_SETUP};
const quiet=list=>list.map(r=>({...r,skipped:SETUP[r.id]||null,devNote:r.skipped||null}));
const lessonTitle=r=>{const n=(r.id.match(/-(\d+)$/)||[])[1];const t=r.title.replace(/^(?:Dojo|Lesson)\s*\d+:\s*/,'');return {...r,title:/^dojo-(int|adv)-/.test(r.id)&&n?'Lesson '+Number(n)+': '+t:r.title.replace(/^(?:Dojo|Lesson)\s*(\d+):\s*/,'Lesson $1: ')}};
const OPP_NAME={toon:'Ink Riot',toonfriend:'Toons (2026)',blueeyes:'Azure Sovereign',kashtira:'Sealed Horizon',mikanko:'Borrowed Bosses',sky:'Zero Protocol',luna:'Moonlit Hunt',hero:'HERO',dtw:'Time Typhoon'};
export const THEATRE_DECKS=[{deck:'branded',name:"Kevy's Branded Deck",short:'Branded',routes:BRANDED_ROUTES,pending:2,pendingText:'2 more Branded combos are written but not shown yet: Aluber + Cartesia (being re-sequenced so Cartesia comes after the Chain) and Ghost Mourner + Albaz (written for the old list; Ghost Mourner is now in your Side Deck).'},
 {deck:'branded',name:'Dojo: beginner lessons (watch first)',short:'Dojo beginner',routes:quiet(DOJO_ROUTES).map(lessonTitle),note:'Lessons 1-10 of the beginner course, played on the real field. Watch one before you try the lesson.'},
 {deck:'branded',name:'Dojo: intermediate and advanced (watch first)',short:'Dojo 11-30',routes:quiet([...DOJO_MORE,...DOJO_489].sort((x,y)=>Number(x.id.match(/(\d+)$/)?.[1]||0)-Number(y.id.match(/(\d+)$/)?.[1]||0))).map(lessonTitle),note:'Lessons 11-30, played on the real field.'},
 {deck:'branded',name:'Rules on the field',short:'Rules demos',routes:quiet(RULE_ROUTES),note:'Watch how a rule changes the next play.'},
 {deck:'branded',name:'Matchup key moments',short:'Key moments',hidden:true,routes:quiet(KEY_MOMENTS)},
 {deck:'branded',name:'Format boards',short:'Format boards',hidden:true,routes:quiet(LUNA_OCT)},
 {deck:'branded',name:'Practice answers',short:'Practice',hidden:true,routes:quiet(PRACTICE_ROUTES)},
 {deck:'branded',name:'Practice drills',short:'Drills',hidden:true,routes:quiet(X477_ROUTES)},
 {deck:'branded',name:'Practice answers 2',short:'Practice 2',hidden:true,routes:quiet([...PRACTICE_489,...PRACTICE_49X])},
 /* 4 Dec 17:15: dot's turn-1 library (RELAY-489 D) - each opponent's real turn-1 board, then Kevy's going-second answer to it */
 ...[['toon','Ink Riot'],['toonfriend','Toons (2026)'],['blueeyes','Azure Sovereign'],['kashtira','Sealed Horizon'],['mikanko','Borrowed Bosses'],['sky','Zero Protocol'],['luna','Moonlit Hunt'],['hero','HERO'],['dtw','Time Typhoon']].map(([o,name])=>({deck:'branded',name:'Their turn 1: '+name,short:'vs '+name+' turn 1',routes:quiet(OPP_T1.filter(r=>r.id.startsWith('opp-'+o+'-t1-'))).map(r=>{const n=Number(r.id.match(/-t1-(\d+)/)[1]);return {...r,title:(/-break$/.test(r.id)?'Board '+n+' answer: ':'Board '+n+': ')+r.title.replace(/\s*\|\s*Branded answer$/,'')}}),note:'Watch how '+name+' opens going first, then the Branded answer to that exact board ("break").'})),
 {deck:'branded',name:'Branded: face the interruption',short:'Branded vs hand traps',routes:quiet(INT_ROUTES),note:'The opponent uses a hand trap at the worst moment. Watch the best way through.'},
 {deck:'branded',name:'Branded: going second',short:'Branded going second',routes:quiet(SECOND_ROUTES),note:'Their turn-1 board is already up. Watch the line through it.'},
 ...[['toon','Ink Riot'],['toonfriend','Toons (2026)'],['blueeyes','Azure Sovereign'],['kashtira','Sealed Horizon'],['mikanko','Borrowed Bosses'],['sky','Zero Protocol'],['luna','Moonlit Hunt'],['hero','HERO — Mask & Vision'],['dtw','Time Typhoon']].map(([deck,name])=>({deck,name,short:name,routes:quiet([...OTHER_ROUTES,...OTHER_T1].filter(r=>r.deck===deck)),note:"How this deck plays. Your Branded deck stands across from it and doesn't interrupt."})).filter(d=>d.routes.length)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Which caption to show for a theatre state (pure; tested in Node).
export function theatreView(t,paused){const {at,bounds,captions,total}=t,n=captions.length;
 const done=bounds.filter(b=>b<=at).length;/* steps completed */
 if(at>=total)return {mode:'end',step:n,of:n,text:captions[n-1],next:null,label:'↺ Watch again'};
 const atBoundary=at===0||bounds.includes(at);
 if(paused&&atBoundary)return done===0?{mode:'start',step:0,of:n,text:'Opening hand. Nothing has happened yet.',next:captions[0],label:'▶ Start step 1'}:{mode:'done',step:done,of:n,text:captions[done-1],next:captions[done],label:'▶ Step '+(done+1)};
 return {mode:paused?'paused':'playing',step:done+1,of:n,text:captions[done],next:null,label:paused?'▶ Resume':'❚❚ Pause'}}

export function installTheatre({preferences,applyPreferences=()=>{},rewind=()=>{},notify=()=>{}}={}){
 if(document.getElementById('theatre-picker'))return {state(){}};
 if(!document.querySelector('link[href$="theatre.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./theatre.css';document.head.append(l)}
 const $=s=>document.querySelector(s);
 // Picker
 const dlg=document.createElement('dialog');dlg.id='theatre-picker';dlg.className='deck-viewer theatre-picker';dlg.setAttribute('aria-labelledby','th-title');
 dlg.innerHTML=`<header class="dv-head"><div><p class="eyebrow">COMBO THEATRE</p><h2 id="th-title">Watch a combo, step by step</h2><p class="muted">Each combo plays on the real duel field. It stops after every step so you can read what happened.</p></div><button type="button" class="dv-close" id="th-close" aria-label="Back to the duel room"><span aria-hidden="true">←</span> Back</button></header>
<div class="dv-body">${THEATRE_DECKS.filter(d=>!d.hidden).map(d=>`<section class="th-deck"><h3>${esc(d.name)}</h3>${d.note?`<p class="th-dnote">${esc(d.note)}</p>`:''}<div class="th-list">${d.routes.filter(r=>r.group!=='enc').map(r=>`<button type="button" class="th-route" data-route="${esc(r.id)}" data-deck="${esc(r.deck||d.deck)}"><b>${esc(r.title)}</b><span>${r.steps.length} steps · ${r.first===false?'going second':'going first'}${r.opponent&&r.opponent!=='branded'&&r.deck==='branded'?' vs '+esc(OPP_NAME[r.opponent]||r.opponent):''}${r.side?' · after siding':''} · hand: ${esc(r.hand[0])}</span>${r.skipped?`<span class="th-note">${esc(r.skipped)}</span>`:''}</button>`).join('')}</div>${d.routes.some(r=>r.group==='enc')?`<h4 class="th-sub">More lines from the Combo Encyclopedia</h4><div class="th-list">${d.routes.filter(r=>r.group==='enc').map(r=>`<button type="button" class="th-route" data-route="${esc(r.id)}" data-deck="${esc(r.deck||d.deck)}"><b>${esc(r.title)}</b><span>${r.steps.length} steps · ${r.first===false?'going second':'going first'}${r.opponent&&r.opponent!=='branded'&&r.deck==='branded'?' vs '+esc(OPP_NAME[r.opponent]||r.opponent):''}${r.side?' · after siding':''} · hand: ${esc(r.hand[0])}</span>${r.skipped?`<span class="th-note">${esc(r.skipped)}</span>`:''}</button>`).join('')}</div>`:''}${d.pending?`<p class="muted small">${esc(d.pendingText||d.pending+' more '+(d.short||'')+' combos are written and will appear here once each one has been played through on the rules engine.')}</p>`:''}</section>`).join('')}</div>`;
 document.body.append(dlg);
 const close=()=>{try{dlg.close()}catch{dlg.removeAttribute('open')}};$('#th-close').onclick=close;dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
 const open=()=>{try{dlg.showModal()}catch{dlg.setAttribute('open','')}};
 const btn=document.createElement('button');btn.type='button';btn.id='theatre-open';btn.className='quiet binder-open theatre-open';btn.innerHTML='<span aria-hidden="true">▶</span> Combos';btn.onclick=open;
 const anchor=$('#binder-open')||$('header.topbar #sound');if(anchor)anchor.before(btn);
 let saved=null;/* the player's own pace, restored when the Theatre ends */
 /* 4 Dec (Seto playtest: 10-38 s a step): Brisk (Duel pace, no boss video clips) is the default; Slower = the old Learning pace with route arrows. */
 const PACES={brisk:{preset:'duel',speed:'75'},slow:{preset:'learning',speed:'100'}};let pace='brisk';try{if(localStorage.getItem('ddl-theatre-pace')==='slow')pace='slow'}catch{}
 const applyPace=()=>{if(!preferences)return;const P=PACES[pace];preferences.preset=P.preset;const sp=$('#speed');if(sp)sp.value=P.speed;applyPreferences()};
 let seatBefore=null,seatSet=null;/* the player's own seat choice, restored too */
 /* 9 Dec 21:00 (dot RELAY-557): the seat comes back before the player's own Start / New matchup reads it, unless they changed it since */
 const restoreSeat=()=>{if(seatBefore==null)return;const v=$('#seat'),before=seatBefore,set=seatSet;seatBefore=seatSet=null;if(!v||(set!=null&&v.value!==set))return;v.value=before};
 /* 9 Dec (dot RELAY-554, Seto's earlier note): the duel setup the Theatre / a Guided lesson changed (Deck A, Deck B, mode, who goes first, seed)
    comes back too, but only where the player hasn't changed that field since; saved deck lists are never touched. */
 let setupBefore=null,setupSet=null;const SETUP=['deck-a','deck-b','mode','first','game-seed'];
 const restoreSetup=()=>{if(!setupBefore)return;const before=setupBefore,set=setupSet;setupBefore=setupSet=null;for(const id of SETUP){const el=$('#'+id);if(!el||before[id]===undefined||el.value!==set[id]||el.value===before[id])continue;if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===before[id]))continue;el.value=before[id];el.dispatchEvent(new Event('change'))}};
 const restore=()=>{restoreSetup();restoreSeat();if(!saved||!preferences)return;preferences.preset=saved.preset;const sp=$('#speed');if(sp)sp.value=saved.speed;saved=null;applyPreferences()};
 let from=null;/* 10 Dec: who opened this replay ('study' or null); sent with Exit */
 function launch(deckId,routeId,by=null){const route=THEATRE_DECKS.flatMap(d=>d.routes).find(r=>r.id===routeId&&(!deckId||r.deck===deckId));if(!route)return;const ok=launchRoute(route);if(ok)from=by;return ok}
 /* 5 Dec: Guided Duel lessons (learn/guided-duel.mjs) launch their own route through the same path; returns true if started */
 function launchRoute(route){from=null;
  const a=$('#deck-a'),b=$('#deck-b'),mode=$('#mode'),first=$('#first'),start=$('#start');
  if(!a||!start||start.disabled){notify('The card library is still loading. Try again in a moment.');return}
  if(![...a.options].some(o=>o.value===route.deck)){notify('This deck is not loaded on this device.',true);return}
  const vals=[...b.options].map(o=>o.value),want=route.opponent||'sky';const opp=vals.find(v=>v!==route.deck&&v===want)||vals.find(v=>v!==route.deck);
  if(route.opponent&&opp!==route.opponent){notify('This combo needs the '+route.opponent+' deck as the opponent, and it is not loaded on this device.',true);return}
  /* 3 Dec: a going-second route puts the opponent in the first seat and shows the field from Kevy's side (seat 2) */
  setupBefore??=Object.fromEntries(SETUP.map(id=>[id,$('#'+id)?.value]));
  if(preferences)saved??={preset:preferences.preset,speed:$('#speed')?.value};/* 10 Dec: kept before the mode changes to Watch below; kept after it, the saved pace was the Watch one, so Play came back at Watch's pace */
  const second=route.first===false;a.value=second?opp:route.deck;a.dispatchEvent(new Event('change'));b.value=second?route.deck:opp;b.dispatchEvent(new Event('change'));
  mode.value='watch';mode.dispatchEvent(new Event('change'));if(first)first.value='0';const view=$('#seat');if(view){seatBefore??=view.value;view.value=second?'1':'0';seatSet=view.value;view.dispatchEvent(new Event('change'))}const seed=$('#game-seed');if(seed)seed.value='';
  // Learning pace for the Theatre (route lines, longer holds); the player's own pace comes back afterwards.
  if(preferences)applyPace();
  setupSet=Object.fromEntries(SETUP.map(id=>[id,$('#'+id)?.value]));
  globalThis.__ddlTheatre=route;document.body.classList.add('in-theatre');/* 4 Dec 15:15 (Seto): set before the opening events so their banners stay quiet */close();start.click();return true}
 dlg.addEventListener('click',e=>{const r=e.target.closest?.('[data-route]');if(r)launch(r.dataset.deck,r.dataset.route)});
 /* 4 Dec (Seto playtest #2): a player's own Start / New matchup never re-launches the last combo (Replay / Watch again use rewind, not Start) */
 document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest?.('#start,#new,#controls-new')){if(globalThis.__ddlTheatre||setupBefore||seatBefore!=null){restoreSetup();restoreSeat()}globalThis.__ddlTheatre=null}},true);/* 9 Dec: the player's own setup is back before their Start reads it */
 // Caption bar (only while a Theatre route is loaded)
 const bar=document.createElement('section');bar.id='theatre-bar';bar.hidden=true;bar.setAttribute('aria-live','polite');
 bar.innerHTML=`<div class="tb-head"><span class="tb-eyebrow">COMBO THEATRE</span><b class="tb-title"></b><span class="tb-opp" hidden></span><span class="tb-step"></span></div><div class="tb-live"></div><div class="tb-scroll"><p class="tb-text"></p><div class="tb-next"><span class="tb-copy"></span><span class="tb-short"></span></div><div class="tb-why" hidden></div></div>
<div class="tb-controls"><button type="button" data-th="back">⏮ Back</button><button type="button" class="tb-whybtn" data-th="why" aria-pressed="false" hidden>💡 Why?</button><button type="button" class="tb-main" data-th="main">▶</button><button type="button" data-th="replay">↺ Replay</button><button type="button" class="tb-pace" data-th="pace"></button><button type="button" data-th="exit">✕ Exit</button></div>`;
 document.body.append(bar);
 /* 10 Dec (dot RELAY-562 row 3): on phones the bar ends above the phase line; only its words scroll, the buttons stay put (theatre.css uses --tb-max). */
 /* 10 Dec 19:00 (dot RELAY-571 row 1): now at every size, against the board's top edge, so no card zone is ever under the bar. */
 const more=()=>{const b=bar.querySelector('.tb-scroll');b.classList.toggle('tb-more',b.scrollHeight-b.clientHeight-b.scrollTop>4)};
 const fit=()=>{if(bar.hidden)return;/* 10 Dec 22:00: a phone held sideways has the bar on the right (theatre.css); the stage shrinks to the room left of it */$('#duel')?.style.setProperty('--th-compact-scale',String(Math.max(.1,Math.min((window.innerWidth-260)/1600,window.innerHeight/1000))));const m=$('.arena-surface')?.getBoundingClientRect();if(m?.height){const v=Math.max(150,Math.floor(m.top-bar.getBoundingClientRect().top)-3)+'px';if(bar.style.getPropertyValue('--tb-max')!==v)bar.style.setProperty('--tb-max',v);
  /* 11 Dec 06:30: card scenes start below the bar (theatre.css), so it never hides their title. Measured from the bar's tallest size, so a scene never jumps when the words change. */
  const r=bar.getBoundingClientRect(),end=Math.ceil(Math.max(r.bottom,r.top+parseFloat(v)))+'px',root=document.documentElement.style;if(root.getPropertyValue('--tb-end')!==end)root.setProperty('--tb-end',end)}more()};
 bar.querySelector('.tb-scroll').addEventListener('scroll',more,{passive:true});
 window.addEventListener('resize',()=>requestAnimationFrame(fit));
 let last=null,lastX=null,whyOn=false,WHY=null,busy=false,busyTimer=0,fitTimer=0;
 /* 4 Dec (Seto playtest): a step only shows ✓ / Watch again once its scenes have finished (app.mjs sends ddl-fx-busy). */
 document.addEventListener('ddl-fx-busy',e=>{const v=!!e.detail;clearTimeout(busyTimer);if(v){if(!busy){busy=true;if(last&&lastX)state(lastX)}}else busyTimer=setTimeout(()=>{busy=false;if(last&&lastX)state(lastX)},350)});
 /* 3 Dec 19:00: "Why?" notes per step (ChatGPT dot, RELAY-466 Part C), all 10 routes (4 Dec: white-dragon = dot's White Dragon Why r2, RELAY-471). */
 /* 4 Dec 15:40: plus dot's Why notes for the 58 RELAY-482 routes (why-dot.json, same shape) */
 Promise.all(['./theatre/why-branded.json','./theatre/why-dot.json','./theatre/why-rules.json'].map(u=>fetch(u,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null))).then(js=>{WHY=Object.assign({},...js.map(j=>j?.routes||{}));if(lastX)state(lastX)}).catch(()=>{});
 bar.addEventListener('click',e=>{const b=e.target.closest?.('[data-th]');if(!b||!last)return;const t=last.theatre,v=theatreView(t,last.paused);
  if(b.dataset.th==='main'){if(busy&&(v.mode==='done'||v.mode==='end'))return;if(v.mode==='end'){rewind(0);return}$('#pause')?.click();return}
  if(b.dataset.th==='why'){whyOn=!whyOn;state(lastX);const box=bar.querySelector('.tb-scroll'),w=bar.querySelector('.tb-why');box.scrollTop=whyOn&&!w.hidden?w.offsetTop:0;return}
  if(b.dataset.th==='pace'){pace=pace==='brisk'?'slow':'brisk';try{localStorage.setItem('ddl-theatre-pace',pace)}catch{}applyPace();state(lastX);return}
  if(b.dataset.th==='replay'){rewind(0);return}
  if(b.dataset.th==='back'){const done=t.bounds.filter(x=>x<=t.at).length,onEdge=t.at===0||t.bounds.includes(t.at);const target=onEdge?(done>=2?t.bounds[done-2]:0):(done>=1?t.bounds[done-1]:0);rewind(target);return}
  if(b.dataset.th==='exit')exit()});
 function exit(){globalThis.__ddlTheatre=null;bar.hidden=true;last=null;lastX=null;document.body.classList.remove('in-theatre','in-guided');restore();($('#new')||$('#controls-new'))?.click();const by=from;from=null;if(by)document.dispatchEvent(new CustomEvent('ddl-theatre-exit',{detail:{from:by}}))}
 /* 4 Dec 15:15 (Seto playtest): the bar covers the opponent's LP badge in portrait, so the bar shows it too */
 const oppLp=()=>{const o=bar.querySelector('.tb-opp'),v=$('#opp-lp .lp-value')?.textContent?.trim();o.hidden=!v;o.textContent=v?'Opponent '+v+' LP':''};
 {const n=$('#opp-lp');if(n&&window.MutationObserver)new MutationObserver(()=>{if(!bar.hidden)oppLp()}).observe(n,{subtree:true,childList:true,characterData:true})}
 function state(x){if(!x||x.type!=='state')return;lastX=x;const t=x.theatre;
  if(!t){if(last||saved){bar.hidden=true;last=null;document.body.classList.remove('in-theatre','in-guided');restore()}return}
  last={theatre:t,paused:!!x.paused};if(t.guided){bar.hidden=true;document.body.classList.add('in-theatre','in-guided');return}/* 5 Dec: a Guided lesson has its own panel */let v=theatreView(t,!!x.paused);if(v.mode==='start'&&SETUP[t.id])v={...v,text:'Before you start: '+SETUP[t.id]};/* 4 Dec: dot's setup line */if(busy&&(v.mode==='done'||v.mode==='end'))v={...v,mode:'finishing',next:null,label:'… Finishing step '+v.step};bar.hidden=false;document.body.classList.add('in-theatre');
  bar.dataset.mode=v.mode;bar.querySelector('.tb-title').textContent=t.title;oppLp();bar.querySelector('.tb-step').textContent=v.step?`Step ${v.step} of ${v.of}`+(v.mode==='done'||v.mode==='end'?' ✓':''):'Ready';
  {const p=bar.querySelector('.tb-text');if(p.textContent!==v.text){p.textContent=v.text;bar.querySelector('.tb-scroll').scrollTop=0}}const nx=bar.querySelector('.tb-next');nx.hidden=!v.next;{const full=v.next?'Next: '+v.next:'',short=v.next&&NEXT_SHORT[t.id]?.[v.step+1];nx.querySelector('.tb-copy').textContent=full;nx.querySelector('.tb-short').textContent=short?'Next: '+short:'';nx.classList.toggle('has-short',!!short)}/* 10 Dec (dot RELAY-566): phones show the short line */
  bar.querySelector('.tb-main').textContent=v.label;const pb=bar.querySelector('.tb-pace');pb.textContent=pace==='brisk'?'🐢 Slower':'⚡ Faster';pb.title=pace==='brisk'?'Play steps at the slower Learning pace, with route arrows':'Play steps at the brisk pace';bar.querySelector('[data-th=back]').disabled=t.at===0;
  const notes=WHY?.[t.id],w=notes&&v.step>0?notes[v.step-1]:null,wb=bar.querySelector('.tb-whybtn'),wd=bar.querySelector('.tb-why');
  wb.hidden=!notes;wb.setAttribute('aria-pressed',String(whyOn));wd.hidden=!(whyOn&&w);bar.classList.toggle('why-open',!wd.hidden);
  wd.innerHTML=whyOn&&w?`<p><b>Why:</b> ${esc(w.why)}</p>${w.ifInterrupted?`<p><b>If a hand trap hits:</b> ${esc(w.ifInterrupted)}</p>`:''}${w.rule?`<p><b>Rule:</b> ${esc(w.rule)}</p>`:''}`:'';fit();requestAnimationFrame(fit);clearTimeout(fitTimer);fitTimer=setTimeout(fit,450)/* after the board has moved down */}
 return {state,open,launch,launchRoute,exit}}
