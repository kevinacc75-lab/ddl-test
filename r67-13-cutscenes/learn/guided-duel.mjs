// Guided Duel lessons (Claude, 5 Dec 2026; dot's LEAD job "Guided Duel lesson 1, end to end").
// Learn > Guided Duel > Lesson 1 plays dot's verified guided-01 route on the real field (the Theatre's recorded-route
// path in worker.mjs). Playback stops before each learner cue. This panel offers only the scored options for that cue,
// and only after the worker reports that the live engine prompt matches the lesson (seat, prompt kind, option labels).
//  - Right pick: sent to the worker, which sends it to the engine only if that option's response is the verified one.
//  - Wrong pick: feedback here; nothing is sent, nothing advances.
//  - Hint: text only.  Show me: plays the step as a labelled demo, never credited; Try again rewinds to the cue.
//  - Any mismatch: "This lesson step didn't load" with Restart / Exit; no choice is made for the learner.
// Copy: dot's screen copy (RELAY-505), authored by ChatGPT - pending Seto/team fact check.
import R01 from '../theatre/routes-guided-01.mjs';import R02 from '../theatre/routes-guided-02.mjs';import R03 from '../theatre/routes-guided-03.mjs';import R04 from '../theatre/routes-guided-04.mjs';import R05 from '../theatre/routes-guided-05.mjs';import R06 from '../theatre/routes-guided-06.mjs';import R07 from '../theatre/routes-guided-07.mjs';import R08 from '../theatre/routes-guided-08.mjs';import R09 from '../theatre/routes-guided-09.mjs';import R10 from '../theatre/routes-guided-10.mjs';
const ROUTES=[...R01,...R02,...R03,...R04,...R05,...R06,...R07,...R08,...R09,...R10];/* 11 Dec 12:00: lessons 10A and 10B (one module) from dot's RELAY-590 *//* 11 Dec 07:00: lesson 9 from dot's RELAY-587 *//* 10 Dec 19:00: lesson 6 from dot's RELAY-575 *//* 10 Dec: lesson 5 from dot's RELAY-572 *//* 10 Dec: lesson 4 from dot's RELAY-569 *//* 9 Dec: lesson 3 from dot's RELAY-537 *//* 5 Dec 06:15: lesson 2 from dot's Package 3 route + Package 5 copy / cue map r7 */

export const GUIDED_AVAILABLE=['guided-01','guided-02','guided-03','guided-04','guided-05','guided-06','guided-07','guided-08','guided-09','guided-10','guided-10b'];
const PROGRESS_KEY='ddl-guided-progress-v1';
export function guidedProgress(){try{return JSON.parse(localStorage.getItem(PROGRESS_KEY)||'{}')||{}}catch{return {}}}
function saveProgress(id){try{const p=guidedProgress();p[id]={done:true,at:new Date().toISOString().slice(0,10)};localStorage.setItem(PROGRESS_KEY,JSON.stringify(p))}catch{}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Which screen to show for a theatre state (pure; tested in Node). t = x.theatre, lesson = copy for the route.
export function guidedMode(t,paused,lesson,started=true){const g=t?.guided;if(!g||!lesson)return {mode:'off'};const at=t.at,total=t.total;
 if(g.demoAt!=null&&at>g.demoAt)return {mode:paused||at>=total?'demo-done':'demo',demoAt:g.demoAt};
 if(g.demoAt!=null)return {mode:'demo',demoAt:g.demoAt};
 if(at>=total){const e=g.end||{},want=lesson.end||{},all=g.cues.every(a=>g.solved.includes(a));
  let ok=all&&Array.isArray(e.misses)&&e.misses.length===0;/* every lesson: the route's verified end board */
  if(want.monsterFaceUp||want.damage!=null)ok=ok&&e.monsterFaceUp===true&&e.spellSet===true&&e.damage===want.damage;/* lesson 1's extra check */
  return {mode:ok?'complete':'fallback',why:ok?null:'end'}}
 const ci=g.cues.indexOf(at);
 if(at===0&&!started&&!g.solved.length&&(paused||ci>=0))return {mode:'intro'};/* 5 Dec 06:15: lesson 2 opens on a cue at response 0; the intro shows first */
 if(ci>=0&&!g.solved.includes(at)){const c=lesson.choices.find(c=>c.at===at),q=g.cue;
  if(!c||!q||q.at!==at||!q.seatOk||!q.kindOk||!c.options.every(o=>q.labels.includes(o)))return {mode:'fallback',why:'cue'};
  return {mode:'cue',index:ci,choice:c,options:q.labels.filter(l=>c.options.includes(l))}}
 if(at===0&&paused&&!g.solved.length)return {mode:'intro'};
 return {mode:paused?'held':'watch'}}

/* 11 Dec 04:00: the recap waits for the last card scene. Pure; tested in Node. s = {busy, since (last scene start/stop), first (recap first due)}.
   Shows 350 ms after the scenes stop (one scene can follow another), or after 20 s without any scene news so a lost "finished" can never block a lesson. */
export const RECAP_SETTLE=350,RECAP_MAX=20000;
export function recapWait(now,s){const from=Math.max(s.since,s.first);return Math.max(0,from+(s.busy?RECAP_MAX:RECAP_SETTLE)-now)}

export function installGuided({theatre,getWorker,rewind,notify=()=>{}}={}){
 if(typeof document==='undefined'||document.getElementById('guided-panel'))return {state(){}};
 if(!document.querySelector('link[href$="guided-duel.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./learn/guided-duel.css';document.head.append(l)}
 let COPY=null;const copyReady=fetch('./learn/guided-copy.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{COPY=j;return j}).catch(()=>null);
 const panel=document.createElement('section');panel.id='guided-panel';panel.hidden=true;panel.setAttribute('aria-live','polite');panel.setAttribute('aria-label','Guided Duel');document.body.append(panel);
 // Only the narrow Guided layout consumes this measurement. The dock floats
 // outside #duel so its content can grow without ever covering the hand or LP.
 const narrow=window.matchMedia('(orientation:portrait),(max-width:700px)');
 const updateDock=()=>{const stage=document.getElementById('duel');if(!stage)return;
  const reserve=narrow.matches&&!panel.hidden?Math.ceil(panel.getBoundingClientRect().height+(parseFloat(getComputedStyle(panel).bottom)||0)+6):0;
  stage.style.setProperty('--gd-dock',reserve+'px');document.body.style.setProperty('--gd-dock',reserve+'px');/* 10 Dec: the event stage sits outside #duel */
  stage.style.setProperty('--gd-compact-scale',String(Math.max(.1,Math.min((window.innerWidth-264)/1600,window.innerHeight/1000))))};
 if(typeof ResizeObserver==='function')new ResizeObserver(updateDock).observe(panel);
 window.addEventListener('resize',updateDock,{passive:true});
 let active=null,lastX=null,local=null,railRest=null,sent=null,rejectSeen=0,lastRight=null,confirm=null,credited=false,started=false;
 const ui=k=>COPY?.ui?.[k]||k;
 const lessonCopy=()=>active&&COPY?.lessons?.[active];
 async function start(id){if(!GUIDED_AVAILABLE.includes(id)){notify(ui('nextUnavailable'));return false}await copyReady;const route=ROUTES.find(r=>r.id===id),L=COPY?.lessons?.[id];
  if(!route||!L){notify('This lesson could not load. Try again from Learn.',true);return false}
  const ok=theatre?.launchRoute?.({...route,guided:{end:L.end}});if(!ok)return false;
  active=id;lastX=null;local=null;sent=null;lastRight=null;confirm=null;credited=false;started=false;rejectSeen=0;panel.hidden=false;panel.dataset.mode='loading';
  panel.innerHTML=`<div class="gd-head"><span class="gd-eyebrow">${esc(ui('title')).toUpperCase()} · LESSON ${L.lesson}</span><b>${esc(L.title)}</b></div><p class="gd-text">${esc(ui('loading'))}</p>`;return true}
 function leave(toLearn=true){clearTimeout(recapTimer);recapTimer=0;recapShown=false;fx.first=0;const was=active;active=null;panel.hidden=true;panel.innerHTML='';local=null;sent=null;confirm=null;document.body.classList.remove('in-guided');
  theatre?.exit?.();if(toLearn&&was)setTimeout(()=>document.dispatchEvent(new CustomEvent('ddl-learn-open',{detail:{view:'guided'}})),60)}
 function resume(){if(lastX?.paused)document.getElementById('pause')?.click()}
 function post(type,extra){const w=getWorker?.();if(!w||!lastX?.theatre)return false;w.postMessage({type,id:lastX.theatre.id,at:lastX.theatre.at,...extra});return true}
 const btn=(act,label,cls='')=>`<button type="button" data-gd="${act}"${cls?` class="${cls}"`:''}>${esc(label)}</button>`;
 const fx={busy:false,since:0,first:0};let recapTimer=0,recapShown=false;
 {const v=document.getElementById('victory-scene');if(v&&window.MutationObserver)new MutationObserver(()=>{if(v.open&&active){try{v.close()}catch{}}}).observe(v,{attributes:true,attributeFilter:['open']})}/* 11 Dec 12:00 (dot RELAY-590, Lesson 10B ends in a real win): in a Guided lesson the duel's own Victory screen is closed at once so it never covers the lesson recap; the recap is the lesson's ending */
 document.addEventListener('ddl-fx-busy',e=>{fx.busy=!!e.detail;fx.since=Date.now();if(active&&recapTimer)render()});
 let shownKey='';
 function replacePanel(html,key=''){
  const prior=document.activeElement;
  const focus=panel.contains(prior)?prior?.dataset:null;
  /* 9 Dec 06:00: only .gd-body scrolls and it is rebuilt on every state tick - keep the learner's scroll while the view is unchanged.
     9 Dec 12:00 (dot RELAY-542 E / C2): on a new Hint or wrong answer, scroll the smallest distance that shows the first whole answer
     (or Try again) together with the feedback; if both cannot fit, the feedback folds to two lines with "Read full hint" and the
     answer stays in view. A "Back to question" control appears in the header while the question is scrolled out of view. */
  const keep=panel.querySelector('.gd-body')?.scrollTop||0,same=key&&key===shownKey;shownKey=key;
  panel.innerHTML=html;
  const body=panel.querySelector('.gd-body'),fb=panel.querySelector('.gd-hint,.gd-wrong'),done=panel.querySelector('.gd-done');
  if(!same)autoTop=null;
  if(body){
   /* the learning-cue strip can join the head after this render and shrink the body, so an automatic fit is redone until the learner scrolls */
   if(same&&fb&&autoTop!=null&&Math.abs(keep-autoTop)<2)fitFeedback(body,fb);
   else if(same)body.scrollTop=keep;
   else if(done)body.scrollTop=0;
   else if(fb){fitFeedback(body,fb);for(const ms of [120,400,900])setTimeout(()=>{if(body.isConnected&&autoTop!=null&&Math.abs(body.scrollTop-autoTop)<2){fitFeedback(body,fb);syncQ?.()}},ms)}
   if(fb&&refit){refit.disconnect();refit.observe(body)}
   const q=body.querySelector('.gd-q'),bq=panel.querySelector('.gd-backq'),cnt=panel.querySelector('.gd-count');
   if(q&&bq){const sync=()=>{const off=q.getBoundingClientRect().top<body.getBoundingClientRect().top-1;bq.hidden=!off;if(cnt)cnt.hidden=off};syncQ=sync;sync();body.addEventListener('scroll',sync,{passive:true})}else syncQ=null;
  }
  if(done&&(!same||prior?.classList?.contains('gd-done'))){done.focus({preventScroll:true});return}
  if(!focus?.gd)return;
  const buttons=[...panel.querySelectorAll('button[data-gd]:not(:disabled):not([hidden])')];
  const next=buttons.find(b=>b.dataset.gd===focus.gd&&b.dataset.label===focus.label)||buttons.find(b=>b.dataset.gd==='stay')||buttons.find(b=>!b.classList.contains('gd-quiet'))||buttons[0];
  next?.focus({preventScroll:true});
  if(next&&!same&&!fb){const a=next.getBoundingClientRect(),p=(body&&body.contains(next)?body:panel).getBoundingClientRect();if(a.top<p.top||a.bottom>p.bottom)next.scrollIntoView({block:'nearest'})}
 }
 let autoTop=null,syncQ=null;
 /* layout work is deferred a frame: changing layout inside the observer callback raises a window "ResizeObserver loop" error, which the duel's error recovery reacts to */
 const refit=typeof ResizeObserver==='function'?new ResizeObserver(es=>{const body=es[es.length-1]?.target;requestAnimationFrame(()=>{const fb=body?.querySelector('.gd-hint,.gd-wrong');
  if(body?.isConnected&&fb&&autoTop!=null&&Math.abs(body.scrollTop-autoTop)<2){fitFeedback(body,fb);syncQ?.()}})}):null;
 function fitFeedback(body,fb){
  /* 12 Dec 03:00 (dot's 12 Dec phone wording check, rows 1 and 5): a Hint keeps EVERY answer in view, not just the first - the target is the last answer (or Try again) */
  const opts=body.querySelectorAll('.gd-opt'),target=opts.length?opts[opts.length-1]:body.querySelector('[data-gd="retry"]'),B=()=>body.getBoundingClientRect();
  if(local?.full){body.scrollTop+=fb.getBoundingClientRect().top-B().top-4;autoTop=body.scrollTop;return}
  const show=()=>{const t=target?target.getBoundingClientRect().bottom:fb.getBoundingClientRect().bottom;body.scrollTop+=Math.max(0,t-B().bottom+2)};
  show();
  if(target&&fb.getBoundingClientRect().top<B().top-1&&!fb.classList.contains('gd-clamp')){
   /* both cannot fit: fold the feedback (remembered, so later state ticks render it folded too) */
   if(local)local.clamp=true;fb.classList.add('gd-clamp');fb.dataset.gd='fullfb';fb.setAttribute('role','button');fb.tabIndex=0;fb.setAttribute('aria-expanded','false');
   fb.setAttribute('aria-label',(fb.classList.contains('gd-hint')?ui('readFullHint'):ui('readFullFeedback'))+': '+fb.textContent);
   body.scrollTop=0;show()}
  autoTop=body.scrollTop
 }
 function render(){const x=lastX,t=x?.theatre,L=lessonCopy();if(!t||!L)return;let v=guidedMode(t,!!x.paused,L,started);
  if(sent!=null&&t.at===sent&&v.mode==='cue')v={...v,mode:'sending'};
  clearTimeout(recapTimer);recapTimer=0;
  if(v.mode!=='complete'){recapShown=false;fx.first=0}
  else{if(!credited){credited=true;saveProgress(active)}/* credit is saved at once, even if the learner leaves during the scene */
   if(!recapShown){fx.first||=Date.now();const ms=recapWait(Date.now(),fx);if(ms){v={mode:'watch'};recapTimer=setTimeout(render,ms+5)}else recapShown=true}}
  panel.dataset.mode=v.mode;panel.dataset.at=String(t.at);const n=L.choices.length,isCue=v.mode==='cue'||v.mode==='sending';
  /* 9 Dec 15:00 (dot RELAY-547 follow-up): after Try again the short-phone chain strip stays aside for the rest of that choice, so both answers stay in view (CSS limits this to short phones) */
  panel.classList.toggle('gd-rail-rest',isCue&&railRest===t.at);
  /* 9 Dec 12:00 (dot RELAY-542 C1): on a phone decision screen the head reads "LESSON 3 ... Choice 2 of 4", then the short cue title (full title elsewhere) */
  const title=isCue&&L.shortTitle?`<span class="gd-tl">${esc(L.title)}</span><span class="gd-ts">${esc(L.shortTitle)}</span>`:esc(L.title);
  const head=`<div class="gd-head"><span class="gd-eyebrow"><span class="gd-brand">${esc(ui('title')).toUpperCase()} · </span>LESSON ${L.lesson}</span><b>${title}</b>${isCue?`<span class="gd-count">${esc(ui('choiceCount').replace('{current}',v.index+1).replace('{total}',n))}</span><button type="button" class="gd-backq" data-gd="backq" hidden>↑ ${esc(ui('backToQuestion'))}</button>`:''}</div>`;
  /* 9 Dec 06:00 (dot RELAY-538): Restart and Exit live in a non-scrolling footer; only the lesson body scrolls, so Exit is always reachable on a phone */
  const quiet='',tools='',foot=`<div class="gd-foot">${btn('restart',ui('restart'),'gd-quiet')}${btn('exit',ui('exit'),'gd-quiet')}</div>`,wrap=(b,f)=>`<div class="gd-body">${b}</div>${f?foot:''}`;
  if(confirm){replacePanel(head+wrap(`<h3>${esc(ui(confirm+'Heading'))}</h3><p class="gd-text">${esc(ui(confirm+'Body'))}</p><div class="gd-actions">${btn('confirm-'+confirm,ui(confirm),'gd-main')}${btn('stay',ui('stay'))}</div>`),'confirm|'+confirm);return}
  /* 10 Dec 22:30 (dot RELAY-574 row 4): the whole Chain in the order it resolves, so a glance away doesn't lose it */
  const cs=L.chainStrip,strip=cs?`<p class="gd-strip"><b>${esc(cs.label)}</b><span class="gd-links">${cs.links.map(([n,name])=>`<span><i>${n}</i> ${esc(name)}</span>`).join('<em aria-hidden="true">→</em>')}</span></p>`:'';
  /* 11 Dec 15:00 (Kevy: "for 10B, a simple 'Replaying Part 1' progress line, not a Skip button"): while 10B replays 10A's moves
     before its first choice, the coach panel says how far the replay has got. dot's RELAY-597 JOB E copy can replace the
     wording through the lesson's "replayProgress" ({n} = moves replayed, {m} = moves before your first choice). */
  const firstCue=t.guided?.cues?.[0],rp=L.replayProgress||(active==='guided-10b'?'Replaying Part 1 · move {n} of {m}':null);
  const replay=rp&&firstCue>0&&t.at<firstCue&&!(t.guided?.solved?.length)?`<p class="gd-sub gd-replay" role="status">${esc(rp.replace('{n}',Math.min(t.at+1,firstCue)).replace('{m}',firstCue))}</p><progress class="gd-replay-bar" max="${firstCue}" value="${Math.min(t.at+1,firstCue)}" aria-hidden="true"></progress>`:'';
  let body='';
  if(v.mode==='intro')body=`<p class="gd-text">${esc(L.intro)}</p><p class="gd-sub"><b>Goal:</b> ${esc(L.goal)}</p>${L.setup?`<p class="gd-sub">${esc(L.setup)}</p>`:''}<div class="gd-actions">${btn('start',ui('start'),'gd-main')}${quiet}</div>`;
  else if(v.mode==='watch'||v.mode==='held')body=(lastRight!=null?`<p class="gd-right"><b>${esc(ui('rightHeading'))}</b> ${esc(lastRight)}</p>`:'')+`<p class="gd-text gd-watching">${esc(ui('watch'))}…</p>`+replay+(cs&&t.at>=cs.from&&t.at<cs.to?strip:'')+(v.mode==='held'?`<div class="gd-actions">${btn('resume',ui('continueButton'),'gd-main')}${quiet}</div>`:tools);
  else if(v.mode==='cue'||v.mode==='sending'){const c=v.choice;
   const opts=v.options.map(l=>`<button type="button" class="gd-opt" data-gd="pick" data-label="${esc(l)}"${v.mode==='sending'?' disabled':''}>${esc(l)}</button>`).join('');
   let fb='';const mine=local?.at===t.at,fold=mine&&local.clamp&&!local.full,fa=k=>fold?` gd-clamp" data-gd="fullfb" role="button" tabindex="0" aria-expanded="false" aria-label="${esc(ui(k))}`:'';
   if(mine&&local.kind==='wrong')fb=`<p class="gd-wrong${fa('readFullFeedback')}"${fold?'':' role="alert"'}><b>${esc(ui('wrongHeading'))}</b> ${esc(c.wrongBy?.[local.label]||c.wrong)}</p>`;else if(mine&&local.kind==='hint')fb=`<p class="gd-hint${fa('readFullHint')}"><b>${esc(ui('hintHeading'))}:</b> ${esc(c.hint)}</p>`;
   body=`<p class="gd-eyebrow gd-move${fb?' gd-move-fb':''}">${esc(ui('yourMove'))}</p><p class="gd-text gd-q" tabindex="-1">${esc(c.prompt)}</p>${fb}`+(local?.kind==='wrong'&&local.at===t.at?`<div class="gd-actions">${btn('retry',ui('tryAgain'),'gd-main')}${quiet}</div>`:`<div class="gd-opts">${opts}</div><div class="gd-actions">${btn('hint',ui('hint'))}${btn('show',ui('showMe'))}${quiet}</div>`)}
  else if(v.mode==='demo'){const c=L.choices.find(c=>c.at===v.demoAt);body=`<p class="gd-eyebrow gd-demo">${esc(ui('demoLabel'))}</p><p class="gd-text">${esc(c?.show||'')}</p>`+tools}
  else if(v.mode==='demo-done'){const c=L.choices.find(c=>c.at===v.demoAt);body=`<p class="gd-eyebrow gd-demo">${esc(ui('demoLabel'))}</p><p class="gd-text">${esc(c?.show||'')}</p><p class="gd-sub">${esc(ui('demoComplete'))}</p><div class="gd-actions">${btn('demo-retry',ui('tryAgain'),'gd-main')}${quiet}</div>`}
  else if(v.mode==='complete'){const next=L.next&&GUIDED_AVAILABLE.includes(L.next);
   body=`<h3 class="gd-done" tabindex="-1">✓ ${esc(ui('complete'))}</h3><p class="gd-eyebrow">${esc(ui('recap')).toUpperCase()}</p>${strip}<ul class="gd-recap">${L.recap.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>${L.recapSummary?`<p class="gd-text">${esc(L.recapSummary)}</p>`:''}${L.readyWhen?`<p class="gd-sub"><b>Ready for the next lesson when:</b> ${esc(L.readyWhen.replace(/^You can /,'you can '))}</p>`:''}${next?'':`<p class="gd-sub">${esc(L.nextTeaser)} ${esc(ui('nextUnavailable'))}</p>`}<div class="gd-actions">${next?btn('next',ui('next'),'gd-main'):''}${btn('back',ui('back'),next?'':'gd-main')}${btn('confirm-restart',ui('restart'))}</div>`}
  else if(v.mode==='fallback')body=`<h3>${esc(ui('fallbackHeading'))}</h3><p class="gd-text">${esc(ui('fallbackBody'))}</p><div class="gd-actions">${btn('confirm-restart',ui('restart'),'gd-main')}${btn('back',ui('back'))}</div>`;
  replacePanel(head+wrap(body,!['complete','fallback','loading'].includes(v.mode)),[v.mode,t.at,local?.at===t.at?local.kind+(local.full?'+full':''):''].join('|'))}
 panel.addEventListener('click',e=>{const b=e.target.closest?.('[data-gd]');if(!b||b.disabled||!lastX?.theatre)return;const a=b.dataset.gd,t=lastX.theatre,L=lessonCopy();
  if(a==='start'){started=true;if(t.at===0&&t.guided?.cues?.includes(0)){render();return}resume();return}
  if(a==='resume'){resume();return}
  if(a==='pick'){const c=L?.choices.find(c=>c.at===t.at);if(!c)return;if(b.dataset.label===c.answer){if(post('guided-answer',{label:b.dataset.label})){sent=t.at;lastRight=c.right||'';local=null}}else local={at:t.at,kind:'wrong',label:b.dataset.label};render();return}
  if(a==='retry'){railRest=t.at;local=null;render();return}
  if(a==='fullfb'){if(local){local.full=true;local.clamp=false}render();return}
  if(a==='backq'){const bd=panel.querySelector('.gd-body');if(bd)bd.scrollTop=0;panel.querySelector('.gd-q')?.focus?.({preventScroll:true});return}
  if(a==='hint'){local={at:t.at,kind:'hint'};render();return}
  if(a==='show'){if(post('guided-show')){sent=t.at;lastRight=null;local=null}render();return}
  if(a==='demo-retry'){const at=t.guided?.demoAt;if(at!=null){lastRight=null;rewind(at)}return}
  if(a==='restart'||a==='exit'){confirm=a;render();return}
  if(a==='stay'){confirm=null;render();return}
  if(a==='confirm-restart'){confirm=null;lastRight=null;local=null;sent=null;credited=false;started=false;rewind(0);return}
  if(a==='confirm-exit'||a==='back'){leave(true);return}
  if(a==='next'){const nx=L?.next;leave(false);setTimeout(()=>start(nx),120);return}});
 panel.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target?.dataset?.gd==='fullfb'){e.preventDefault();e.target.click()}});
 document.addEventListener('ddl-guided-lesson',e=>{if(e.detail?.id)start(e.detail.id)});
 function state(x){if(!x||x.type!=='state')return;const t=x.theatre;
  if(!active)return;if(!t?.guided||!ROUTES.some(r=>r.id===t.id&&r.id===active)){if(lastX&&!t){/* the duel left the lesson (New matchup etc.) */active=null;panel.hidden=true;panel.innerHTML='';document.body.classList.remove('in-guided')}return}
  if(sent!=null&&t.at!==sent)sent=null;const rj=t.guided.reject;if(rj&&rj.n!==rejectSeen){rejectSeen=rj.n;sent=null;if(rj.reason==='mismatch'||rj.reason==='rejected'){lastX={...x,theatre:{...t,guided:{...t.guided,cue:null}}};panel.hidden=false;render();return}}
  lastX=x;panel.hidden=false;render()}
 return {state,start,leave,get active(){return active}}}
