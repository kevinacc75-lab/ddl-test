// Guided Duel lessons (Claude, 5 Dec 2026; dot's LEAD job "Guided Duel lesson 1, end to end").
// Learn > Guided Duel > Lesson 1 plays dot's verified guided-01 route on the real field (the Theatre's recorded-route
// path in worker.mjs). Playback stops before each learner cue. This panel offers only the scored options for that cue,
// and only after the worker reports that the live engine prompt matches the lesson (seat, prompt kind, option labels).
//  - Right pick: sent to the worker, which sends it to the engine only if that option's response is the verified one.
//  - Wrong pick: feedback here; nothing is sent, nothing advances.
//  - Hint: text only.  Show me: plays the step as a labelled demo, never credited; Try again rewinds to the cue.
//  - Any mismatch: "This lesson step didn't load" with Restart / Exit; no choice is made for the learner.
// Copy: dot's screen copy (RELAY-505), authored by ChatGPT - pending Seto/team fact check.
import R01 from '../theatre/routes-guided-01.mjs';import R02 from '../theatre/routes-guided-02.mjs';
const ROUTES=[...R01,...R02];/* 5 Dec 06:15: lesson 2 from dot's Package 3 route + Package 5 copy / cue map r7 */

export const GUIDED_AVAILABLE=['guided-01','guided-02'];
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

export function installGuided({theatre,getWorker,rewind,notify=()=>{}}={}){
 if(typeof document==='undefined'||document.getElementById('guided-panel'))return {state(){}};
 if(!document.querySelector('link[href$="guided-duel.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./learn/guided-duel.css';document.head.append(l)}
 let COPY=null;const copyReady=fetch('./learn/guided-copy.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{COPY=j;return j}).catch(()=>null);
 const panel=document.createElement('section');panel.id='guided-panel';panel.hidden=true;panel.setAttribute('aria-live','polite');panel.setAttribute('aria-label','Guided Duel');document.body.append(panel);
 let active=null,lastX=null,local=null,sent=null,rejectSeen=0,lastRight=null,confirm=null,credited=false,started=false;
 const ui=k=>COPY?.ui?.[k]||k;
 const lessonCopy=()=>active&&COPY?.lessons?.[active];
 async function start(id){if(!GUIDED_AVAILABLE.includes(id)){notify(ui('nextUnavailable'));return false}await copyReady;const route=ROUTES.find(r=>r.id===id),L=COPY?.lessons?.[id];
  if(!route||!L){notify('This lesson could not load. Try again from Learn.',true);return false}
  const ok=theatre?.launchRoute?.({...route,guided:{end:L.end}});if(!ok)return false;
  active=id;lastX=null;local=null;sent=null;lastRight=null;confirm=null;credited=false;started=false;rejectSeen=0;panel.hidden=false;panel.dataset.mode='loading';
  panel.innerHTML=`<div class="gd-head"><span class="gd-eyebrow">${esc(ui('title')).toUpperCase()} · LESSON ${L.lesson}</span><b>${esc(L.title)}</b></div><p class="gd-text">${esc(ui('loading'))}</p>`;return true}
 function leave(toLearn=true){const was=active;active=null;panel.hidden=true;panel.innerHTML='';local=null;sent=null;confirm=null;document.body.classList.remove('in-guided');
  theatre?.exit?.();if(toLearn&&was)setTimeout(()=>document.dispatchEvent(new CustomEvent('ddl-learn-open',{detail:{view:'guided'}})),60)}
 function resume(){if(lastX?.paused)document.getElementById('pause')?.click()}
 function post(type,extra){const w=getWorker?.();if(!w||!lastX?.theatre)return false;w.postMessage({type,id:lastX.theatre.id,at:lastX.theatre.at,...extra});return true}
 const btn=(act,label,cls='')=>`<button type="button" data-gd="${act}"${cls?` class="${cls}"`:''}>${esc(label)}</button>`;
 function render(){const x=lastX,t=x?.theatre,L=lessonCopy();if(!t||!L)return;let v=guidedMode(t,!!x.paused,L,started);
  if(sent!=null&&t.at===sent&&v.mode==='cue')v={...v,mode:'sending'};
  panel.dataset.mode=v.mode;panel.dataset.at=String(t.at);const n=L.choices.length,head=`<div class="gd-head"><span class="gd-eyebrow">${esc(ui('title')).toUpperCase()} · LESSON ${L.lesson}</span><b>${esc(L.title)}</b>${v.mode==='cue'||v.mode==='sending'?`<span class="gd-count">${esc(ui('choiceCount').replace('{current}',v.index+1).replace('{total}',n))}</span>`:''}</div>`;
  const quiet=`<span class="gd-spacer"></span>${btn('restart',ui('restart'),'gd-quiet')}${btn('exit',ui('exit'),'gd-quiet')}`,tools=`<div class="gd-actions gd-tools">${quiet}</div>`;
  if(confirm){panel.innerHTML=head+`<h3>${esc(ui(confirm+'Heading'))}</h3><p class="gd-text">${esc(ui(confirm+'Body'))}</p><div class="gd-actions">${btn('confirm-'+confirm,ui(confirm),'gd-main')}${btn('stay',ui('stay'))}</div>`;return}
  let body='';
  if(v.mode==='intro')body=`<p class="gd-text">${esc(L.intro)}</p><p class="gd-sub"><b>Goal:</b> ${esc(L.goal)}</p>${L.setup?`<p class="gd-sub">${esc(L.setup)}</p>`:''}<div class="gd-actions">${btn('start',ui('start'),'gd-main')}${quiet}</div>`;
  else if(v.mode==='watch'||v.mode==='held')body=(lastRight!=null?`<p class="gd-right"><b>${esc(ui('rightHeading'))}</b> ${esc(lastRight)}</p>`:'')+`<p class="gd-text gd-watching">${esc(ui('watch'))}…</p>`+(v.mode==='held'?`<div class="gd-actions">${btn('resume',ui('continueButton'),'gd-main')}${quiet}</div>`:tools);
  else if(v.mode==='cue'||v.mode==='sending'){const c=v.choice;
   const opts=v.options.map(l=>`<button type="button" class="gd-opt" data-gd="pick" data-label="${esc(l)}"${v.mode==='sending'?' disabled':''}>${esc(l)}</button>`).join('');
   let fb='';if(local?.at===t.at&&local.kind==='wrong')fb=`<p class="gd-wrong" role="alert"><b>${esc(ui('wrongHeading'))}</b> ${esc(c.wrongBy?.[local.label]||c.wrong)}</p>`;else if(local?.at===t.at&&local.kind==='hint')fb=`<p class="gd-hint"><b>${esc(ui('hintHeading'))}:</b> ${esc(c.hint)}</p>`;
   body=`<p class="gd-eyebrow gd-move">${esc(ui('yourMove'))}</p><p class="gd-text">${esc(c.prompt)}</p>${fb}`+(local?.kind==='wrong'&&local.at===t.at?`<div class="gd-actions">${btn('retry',ui('tryAgain'),'gd-main')}${quiet}</div>`:`<div class="gd-opts">${opts}</div><div class="gd-actions">${btn('hint',ui('hint'))}${btn('show',ui('showMe'))}${quiet}</div>`)}
  else if(v.mode==='demo'){const c=L.choices.find(c=>c.at===v.demoAt);body=`<p class="gd-eyebrow gd-demo">${esc(ui('demoLabel'))}</p><p class="gd-text">${esc(c?.show||'')}</p>`+tools}
  else if(v.mode==='demo-done'){const c=L.choices.find(c=>c.at===v.demoAt);body=`<p class="gd-eyebrow gd-demo">${esc(ui('demoLabel'))}</p><p class="gd-text">${esc(c?.show||'')}</p><p class="gd-sub">${esc(ui('demoComplete'))}</p><div class="gd-actions">${btn('demo-retry',ui('tryAgain'),'gd-main')}${quiet}</div>`}
  else if(v.mode==='complete'){if(!credited){credited=true;saveProgress(active)}const next=L.next&&GUIDED_AVAILABLE.includes(L.next);
   body=`<h3 class="gd-done">✓ ${esc(ui('complete'))}</h3><p class="gd-eyebrow">${esc(ui('recap')).toUpperCase()}</p><ul class="gd-recap">${L.recap.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>${L.recapSummary?`<p class="gd-text">${esc(L.recapSummary)}</p>`:''}${L.readyWhen?`<p class="gd-sub"><b>Ready for the next lesson when:</b> ${esc(L.readyWhen.replace(/^You can /,'you can '))}</p>`:''}${next?'':`<p class="gd-sub">${esc(L.nextTeaser)} ${esc(ui('nextUnavailable'))}</p>`}<div class="gd-actions">${next?btn('next',ui('next'),'gd-main'):''}${btn('back',ui('back'),next?'':'gd-main')}${btn('confirm-restart',ui('restart'))}</div>`}
  else if(v.mode==='fallback')body=`<h3>${esc(ui('fallbackHeading'))}</h3><p class="gd-text">${esc(ui('fallbackBody'))}</p><div class="gd-actions">${btn('confirm-restart',ui('restart'),'gd-main')}${btn('back',ui('back'))}</div>`;
  panel.innerHTML=head+body}
 panel.addEventListener('click',e=>{const b=e.target.closest?.('[data-gd]');if(!b||b.disabled||!lastX?.theatre)return;const a=b.dataset.gd,t=lastX.theatre,L=lessonCopy();
  if(a==='start'){started=true;if(t.at===0&&t.guided?.cues?.includes(0)){render();return}resume();return}
  if(a==='resume'){resume();return}
  if(a==='pick'){const c=L?.choices.find(c=>c.at===t.at);if(!c)return;if(b.dataset.label===c.answer){if(post('guided-answer',{label:b.dataset.label})){sent=t.at;lastRight=c.right||'';local=null}}else local={at:t.at,kind:'wrong',label:b.dataset.label};render();return}
  if(a==='retry'){local=null;render();return}
  if(a==='hint'){local={at:t.at,kind:'hint'};render();return}
  if(a==='show'){if(post('guided-show')){sent=t.at;lastRight=null;local=null}render();return}
  if(a==='demo-retry'){const at=t.guided?.demoAt;if(at!=null){lastRight=null;rewind(at)}return}
  if(a==='restart'||a==='exit'){confirm=a;render();return}
  if(a==='stay'){confirm=null;render();return}
  if(a==='confirm-restart'){confirm=null;lastRight=null;local=null;sent=null;credited=false;started=false;rewind(0);return}
  if(a==='confirm-exit'||a==='back'){leave(true);return}
  if(a==='next'){const nx=L?.next;leave(false);setTimeout(()=>start(nx),120);return}});
 document.addEventListener('ddl-guided-lesson',e=>{if(e.detail?.id)start(e.detail.id)});
 function state(x){if(!x||x.type!=='state')return;const t=x.theatre;
  if(!active)return;if(!t?.guided||!ROUTES.some(r=>r.id===t.id&&r.id===active)){if(lastX&&!t){/* the duel left the lesson (New matchup etc.) */active=null;panel.hidden=true;panel.innerHTML='';document.body.classList.remove('in-guided')}return}
  if(sent!=null&&t.at!==sent)sent=null;const rj=t.guided.reject;if(rj&&rj.n!==rejectSeen){rejectSeen=rj.n;sent=null;if(rj.reason==='mismatch'||rj.reason==='rejected'){lastX={...x,theatre:{...t,guided:{...t.guided,cue:null}}};panel.hidden=false;render();return}}
  lastX=x;panel.hidden=false;render()}
 return {state,start,leave,get active(){return active}}}
