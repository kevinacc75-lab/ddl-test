// M4 Matchup Room (Claude, 4 Dec 2026). Pick two decks and watch the computer pilots play a best of 3 on the real duel field,
// with live commentary (dot's RELAY-491 B lines), Side Deck swaps between games (dot's Side plans, applied only when every
// card is really in that deck), and an end summary (winner, games, turning point, key cards).
// Like the Combo Theatre, this file only drives the app's own controls (#deck-a/#deck-b/#mode/#first/#start/#new) and reads the
// 'duel-state' event; the rules engine (duel.mjs) and the deck lists (decks.json) are unchanged. A sided game plays with a
// swapped copy of the deck inside the worker (sidedDeck in combo-theatre.mjs); nothing is saved.
// The pure parts (side plan check, commentary hooks, line choice, next game, summary) are exported and tested in Node.

export const PACES={watch:{preset:'duel',speed:'75',label:'Watch'},quick:{preset:'broadcast',speed:'35',label:'Quick'},results:{preset:'instant',speed:'1',label:'Results only'}};
const nameCount=(codes,db)=>{const m=new Map();for(const c of codes){const n=db[c]?.name;if(n)m.set(n,(m.get(n)||0)+1)}return m};

// A Side plan applies only if every "out" card is in the Main Deck and every "in" card is in the Side Deck (with counts).
export function sidePlanFor(plans,deck,vsId,goingFirst,db){
 const p=(plans||[]).find(x=>x.deck===deck?.id&&x.vs===vsId&&x.turn===(goingFirst?'first':'second'));
 if(!p)return {plan:null,why:null,reason:'none'};
 if(!p.in.length||p.in.length!==p.out.length)return {plan:null,why:null,reason:'empty'};
 const main=nameCount(deck.main||[],db),side=nameCount(deck.side||[],db),need=(list)=>{const m=new Map();for(const n of list)m.set(n,(m.get(n)||0)+1);return m};
 for(const [n,k] of need(p.out))if((main.get(n)||0)<k)return {plan:null,why:null,reason:'missing',card:n};
 for(const [n,k] of need(p.in))if((side.get(n)||0)<k)return {plan:null,why:null,reason:'missing',card:n};
 return {plan:{in:[...p.in],out:[...p.out]},why:p.why,reason:'ok'}}

export const countList=list=>{const m=new Map();for(const n of list)m.set(n,(m.get(n)||0)+1);return [...m].map(([n,k])=>(k>1?k+'× ':'')+n).join(', ')};

// Next game: game 1 by coin toss; afterwards the loser of the last game goes first. Returns null when the match is decided.
export function nextGame(match,coin=()=>Math.random()<.5?0:1){
 const need=Math.floor(match.bestOf/2)+1;if(match.score[0]>=need||match.score[1]>=need)return null;
 if(match.games.length>=match.bestOf+2)return null;/* draws: never more than 2 extra games */
 const last=match.games.at(-1);const first=!last?coin():last.winner==null?1-last.first:1-last.winner;
 return {index:match.games.length,first}}

const ZONE_FIELD=new Set([4,8]);
// Commentary beats from one batch of raw duel events. ctx: {name(code), chains:{}, resolving, lastBoard:[{monsters,cards}x2]}
export function hooksFrom(events,ctx){const out=[];
 for(const e of events||[]){
  if(e.type==='summon'){out.push({event:e.kind==='normal'?'normalSummon':'specialSummon',seat:e.player,card:ctx.name(e.code)});continue}
  if(e.type==='activate'){const fromHand=e.source?.location===2;ctx.chains[e.chain]={code:e.code,player:e.player,negated:false};
   if(fromHand&&ctx.handTraps?.has(ctx.name(e.code)))out.push({event:'handTrap',seat:e.player,card:ctx.name(e.code)});continue}
  if(e.type==='negate'){const c=ctx.chains[e.chain];if(c)c.negated=true;out.push({event:'negation',seat:c?c.player:null,card:ctx.name(e.code)});continue}
  if(e.type==='resolve'){const c=ctx.chains[e.chain];ctx.resolving={code:e.code,player:e.player,destroyed:0};if(c&&!c.negated&&!ctx.handTraps?.has(ctx.name(e.code)))out.push({event:'chainStarted',seat:e.player,card:ctx.name(e.code)});continue}
  if(e.type==='chainEnd'){ctx.chains={};ctx.resolving=null;continue}
  if(e.type==='move'){const r=e.reason||0,from=e.from?.location,to=e.to?.location;
   if(r&0x80||r&0x8)continue;/* costs and materials are not removal */
   const src=ctx.resolving;
   if(to===16&&ZONE_FIELD.has(from)&&r&1){if(r&0x20){out.push({event:'destruction',seat:1-(e.from.controller??0),card:null})}
    else if(src){src.destroyed++;if(src.destroyed===2){const i=out.findLastIndex(h=>h.event==='destruction'&&h.src===src);if(i>=0)out.splice(i,1);out.push({event:'wipe',seat:src.player,card:null,src})}else if(src.destroyed<2)out.push({event:'destruction',seat:src.player,card:ctx.name(src.code),src})}continue}
   if(to===32&&from!==1&&src&&r&0x40){const faceUp=!!((e.to?.position||0)&5);out.push({event:'banish',seat:src.player,card:faceUp?ctx.name(src.code):null});continue}
   continue}
  if(e.type==='damage'&&e.amount>=2000&&e.source!=='cost'){out.push({event:'lpSwing',seat:1-e.player,card:null,amount:e.amount});continue}
  if(e.type==='win'&&e.reason===1){out.push({event:'lethal',seat:e.player,card:null});continue}
  if(e.type==='turn'&&e.turn>1&&ctx.lastBoard){const prev=1-e.player,b=ctx.lastBoard[prev];if(b){if(b.monsters>=3||b.monsters+b.cards>=5)out.push({event:'passBigBoard',seat:prev,card:null});else if(b.monsters+b.cards===0)out.push({event:'passNothing',seat:prev,card:null})}}
 }
 for(const h of out)delete h.src;return out}

// Choose one line for a beat: the directed matchup first, then the deck's own lines; an exact card line beats a general one;
// higher weight first; a line is not repeated within a game. Returns null when nothing fits.
export function pickLine(data,hook,deckId,vsId,used){if(!data||!deckId)return null;
 const fits=l=>l.event===hook.event&&(l.card==null||l.card===hook.card)&&!used.has(l.line);
 const mu=(data.matchups||[]).find(m=>m.deck===deckId&&m.vs===vsId)?.lines||[];
 const pool=[...mu.filter(fits).map(l=>({l,s:l.weight*10+(l.card?4:0)+2})),...(data.deckLines||[]).filter(d=>d.deck===deckId&&fits(d)).map(l=>({l,s:l.weight*10+(l.card?4:0)}))];
 if(!pool.length)return null;pool.sort((x,y)=>y.s-x.s);const top=pool.filter(p=>p.s===pool[0].s);const pick=top[(used.size*7)%top.length].l;used.add(pick.line);return pick.line}

// End summary: who won, game by game, the turning point (the biggest single hit the match winner landed) and key cards
// (the match winner's most-played public cards).
export function summarize(match,names){const need=Math.floor(match.bestOf/2)+1;const w=match.score[0]>=need?0:match.score[1]>=need?1:match.score[0]>match.score[1]?0:match.score[1]>match.score[0]?1:null;
 let turning=null;for(const g of match.games)for(const h of g.hits||[])if(h.seat===w&&(!turning||h.amount>turning.amount))turning={...h,game:g.index+1};
 const counts=new Map();for(const g of match.games)for(const c of g.plays?.[w]||[])counts.set(c,(counts.get(c)||0)+1);
 const key=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([n,k])=>({name:n,count:k}));
 return {winner:w,winnerName:w==null?null:names[w],score:[...match.score],games:match.games.map(g=>({n:g.index+1,first:names[g.first],winner:g.winner==null?'Draw':names[g.winner],turns:g.turns,lp:g.lp,reason:g.reason,sided:g.sided})),turning,key}}

const WIN_REASON={1:'LP reached 0',2:'Deck ran out',16:'Conceded'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function installMatchupRoom({preferences,applyPreferences=()=>{},notify=()=>{}}={}){
 if(document.getElementById('matchup-room'))return;
 if(!document.querySelector('link[href$="matchup-room.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./matchup-room.css';document.head.append(l)}
 const $=s=>document.querySelector(s);let SIDES=null,TALK=null,MOMENTS={},HANDTRAPS=new Set();
 let DECKS=[],CARDS={};const get=u=>fetch(u).then(r=>r.ok?r.json():null).catch(()=>null);
 const loadData=()=>Promise.all([get('matchup/side-plans.json'),get('matchup/commentary.json'),get('decks.json'),get('deck-cards.json'),get('matchup/key-moments.json')]).then(([s,t,d,c,k])=>{SIDES=s?.plans||[];MOMENTS=k?.moments||{};TALK=t;DECKS=d?.decks||[];CARDS=c?.cards||{};if(!db)cardDb=CARDS;HANDTRAPS=new Set([...(t?.deckLines||[]),...(t?.matchups||[]).flatMap(m=>m.lines)].filter(l=>l.event==='handTrap'&&l.card).map(l=>l.card))});
 let ready=null;const data=()=>ready??=loadData();
 let db=null,cardDb=null;window.addEventListener('duel-state',e=>{if(e.detail?.db)db=cardDb=e.detail.db},{passive:true});
 const deckList=()=>{const a=$('#deck-a');return a?[...a.options].map(o=>({id:o.value,name:o.textContent.trim()})):[]};
 /* 4 Dec 21:00: the duel uses the preset's version for the chosen banlist (app.mjs presetFor), so Side plans are checked against that version */
 const presetFor=(d,id)=>{if(!d)return null;const {banlistVariants,banlistPending,...rest}=d,v=banlistVariants?.[id];return v?{...rest,...v}:rest};
 const deckObj=id=>presetFor(DECKS.find(d=>d.id===id),document.getElementById('banlist')?.value);
 const dname=id=>DECKS.find(d=>d.id===id)?.name||(deckList().find(d=>d.id===id)?.name||id).split(' · ')[0];

 /* 4 Dec 21:30: dot's 20 key moments (RELAY-500 Package 2). Offered for the chosen pairing (either order); each opens the
    moment in the Combo Theatre from the Branded player's side, after the match is left. */
 const momentsFor=(a,b)=>Object.entries(MOMENTS).filter(([,m])=>Array.isArray(m.matchup)&&m.matchup.includes(a)&&m.matchup.includes(b)&&a!==b);
 const momentList=(a,b)=>{const l=momentsFor(a,b);return l.length?`<h3>Watch a key moment</h3><ul class="mr-moments">${l.map(([id,m])=>`<li><button type="button" data-mr-moment="${esc(id)}">▶ ${esc(m.title)}</button><span class="muted">${esc(m.intro||'')}</span></li>`).join('')}</ul>`:''};
 const watchMoment=id=>{if(!MOMENTS[id])return;try{dlg.close()}catch{}if(M)endMatch();document.dispatchEvent(new CustomEvent('ddl-dojo-watch',{detail:{id}}))};
 // Picker page
 const dlg=document.createElement('dialog');dlg.id='matchup-room';dlg.className='deck-viewer matchup-room';dlg.setAttribute('aria-labelledby','mr-title');
 dlg.innerHTML=`<header class="dv-head"><div><p class="eyebrow">MATCHUP ROOM</p><h2 id="mr-title">Matchup Room</h2><p class="muted">Pick two decks and watch them play one game or a best-of-three match, with commentary on the plays that matter.</p></div><button type="button" class="dv-close" id="mr-close"><span aria-hidden="true">←</span> Back</button></header>
<div class="dv-body mr-body"><div class="mr-decks"><label>Deck A<select id="mr-a"></select></label><span class="mr-vs">VS</span><label>Deck B<select id="mr-b"></select></label></div>
<div class="mr-opts"><fieldset><legend>Format</legend><label><input type="radio" name="mr-bo" value="3" checked> Best of 3</label><label><input type="radio" name="mr-bo" value="1"> One game</label></fieldset>
<fieldset><legend>Watch pace</legend>${Object.entries(PACES).map(([k,p],i)=>`<label><input type="radio" name="mr-pace" value="${k}"${i===0?' checked':''}> ${p.label}</label>`).join('')}</fieldset>
<fieldset><legend>Between games</legend><label><input type="checkbox" id="mr-side" checked> Side Deck swaps</label><label><input type="checkbox" id="mr-talk" checked> Live commentary</label></fieldset></div>
<div id="mr-plans" class="mr-plans"></div><button type="button" id="mr-go" class="primary mr-go">⚔ Watch match</button></div>`;
 document.body.append(dlg);
 const close=()=>{try{dlg.close()}catch{dlg.removeAttribute('open')}};$('#mr-close').onclick=close;
 const fill=()=>{const list=deckList();for(const [id,def] of [['#mr-a','branded'],['#mr-b','toon']]){const s=$(id),keep=s.value;s.innerHTML=list.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('');s.value=list.some(d=>d.id===keep)?keep:list.some(d=>d.id===def)?def:list[id==='#mr-a'?0:1]?.id}showPlans()};
 const planText=(deckId,vsId)=>{const d=deckObj(deckId);if(!d||!cardDb)return [];return [true,false].map(f=>{const r=sidePlanFor(SIDES,d,vsId,f,cardDb);return r.plan?`<li><b>${esc(dname(deckId))}, going ${f?'first':'second'}:</b> in ${esc(countList(r.plan.in))}; out ${esc(countList(r.plan.out))}. <span class="muted">${esc(r.why)}</span></li>`:''}).filter(Boolean)};
 function showPlans(){const a=$('#mr-a').value,b=$('#mr-b').value,box=$('#mr-plans');if(a===b){box.innerHTML='<p class="mr-warn">Choose a different deck for Deck B.</p>';$('#mr-go').disabled=true;return}$('#mr-go').disabled=false;
  if(!$('#mr-side').checked||!SIDES){box.innerHTML='<p class="muted">Both decks keep their Main Deck in every game.</p>';return}
  const li=[...planText(a,b),...planText(b,a)];box.innerHTML=(li.length?`<p class="eyebrow">SIDE PLANS FOR THIS MATCHUP</p><ul>${li.join('')}</ul><p class="muted small">Game 1 uses each Main Deck. Side Deck swaps can start in game 2.</p>`:'<p class="muted">No Side plan is set for this pairing, so both decks keep their lists.</p>')+momentList(a,b)}
 for(const id of ['#mr-a','#mr-b','#mr-side'])$(id).onchange=showPlans;
 $('#mr-plans').addEventListener('click',e=>{const km=e.target.closest('[data-mr-moment]');if(km)watchMoment(km.dataset.mrMoment)});
 const open=()=>{data().then(()=>{fill()});fill();try{dlg.showModal()}catch{dlg.setAttribute('open','')}};
 const btn=document.createElement('button');btn.type='button';btn.id='matchup-open';btn.className='quiet binder-open matchup-open';btn.innerHTML='<span aria-hidden="true">⚔</span> Matchup';btn.onclick=open;
 const anchor=$('#theatre-open')||$('#binder-open')||$('header.topbar #sound');if(anchor)anchor.before(btn);

 // Match bar (top of the field while a match runs) and the between-games / summary panel
 const bar=document.createElement('section');bar.id='mr-bar';bar.hidden=true;bar.setAttribute('aria-live','polite');
 bar.innerHTML=`<div class="mr-head"><span class="mr-eyebrow">MATCHUP ROOM</span><b class="mr-score"></b><span class="mr-game"></span></div><p class="mr-line"></p><div class="mr-ctl"><button type="button" data-mr="pace"></button><button type="button" data-mr="end">✕ End match</button></div>`;
 document.body.append(bar);
 const panel=document.createElement('dialog');panel.id='mr-panel';panel.className='mr-panel';document.body.append(panel);
 /* 4 Dec 21:55: the duel's victory scene can open after the between-games / summary panel (seen at 1180x820, Results only); while a match is on, it never covers the panel */
 {const v=document.getElementById('victory-scene');if(v&&window.MutationObserver)new MutationObserver(()=>{if(v.open&&M&&panel.open){try{v.close()}catch{}}}).observe(v,{attributes:true,attributeFilter:['open']});
  new MutationObserver(()=>{if(panel.open&&v?.open){try{v.close()}catch{}}}).observe(panel,{attributes:true,attributeFilter:['open']})}

 let M=null;/* the running match */let lastTouch=0;document.addEventListener('pointerdown',e=>{if(e.isTrusted&&!e.target.closest?.('#mr-bar,#mr-panel'))lastTouch=Date.now()},{capture:true,passive:true});let saved=null,lastLine=0,queue=[],tick=0;
 /* 10 Dec (dot RELAY-561, Seto C-F1): the match pace is temporary. It is set directly, not through the player's own pace control (#lab-pace),
    because that control saves the choice as their normal Watch pace. */
 const setPace=k=>{const P=PACES[k];if(!P||!preferences)return;preferences.preset=P.preset;preferences.tapToContinue=false;const sp=$('#speed');if(sp){sp.value=P.speed;sp.dispatchEvent(new Event('change'))}applyPreferences()};
 /* The setup the match changed (decks, mode, who goes first, seat, seed) comes back afterwards, like the Combo Theatre's, but only where the player
    hasn't changed that field since. The pace comes back last, so it belongs to the mode that is showing again. */
 const SETUP=['deck-a','deck-b','mode','first','seat','game-seed'];let setupBefore=null,setupSet=null;
 const restore=()=>{if(setupBefore){const before=setupBefore,set=setupSet||{};setupBefore=setupSet=null;
   for(const id of SETUP){const el=$('#'+id);if(!el||before[id]===undefined||el.value!==set[id]||el.value===before[id])continue;if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===before[id]))continue;el.value=before[id];el.dispatchEvent(new Event('change'))}}
  if(saved&&preferences&&$('#mode')?.value===saved.mode&&preferences.modePaces?.watch===saved.watch/* changed by the player during the match: keep their choice */){preferences.preset=saved.preset;preferences.tapToContinue=saved.tap;const sp=$('#speed');if(sp&&saved.speed)sp.value=saved.speed;applyPreferences()}else if(saved)$('#mode')?.dispatchEvent(new Event('change'));saved=null};
 const names=()=>[dname(M.a),dname(M.b)];
 const head=()=>{const n=names();bar.querySelector('.mr-score').textContent=`${n[0]} ${M.score[0]} – ${M.score[1]} ${n[1]}`;const g=M.cur;bar.querySelector('.mr-game').textContent=g?`Game ${g.index+1}${M.bestOf>1?' of '+M.bestOf:''} · ${n[g.first]} goes first`:'';bar.querySelector('[data-mr=pace]').textContent=M.pace==='results'?'▶ Watch':M.pace==='quick'?'⏩ Results only':'⏩ Quicker'};
 const say=t=>{bar.querySelector('.mr-line').textContent=t;lastLine=Date.now()};
 clearInterval(tick);tick=setInterval(()=>{if(!M||!queue.length)return;const gap=M.pace==='watch'?4200:M.pace==='quick'?2600:800;if(Date.now()-lastLine<gap)return;say(queue.shift())},400);

 function startMatch(){const a=$('#mr-a').value,b=$('#mr-b').value;if(a===b)return;const pace=document.querySelector('input[name=mr-pace]:checked')?.value||'watch';
  M={a,b,bestOf:Number(document.querySelector('input[name=mr-bo]:checked')?.value||3),pace,side:$('#mr-side').checked,talk:$('#mr-talk').checked,score:[0,0],games:[],cur:null};
  if(preferences)saved??={preset:preferences.preset,speed:$('#speed')?.value,tap:preferences.tapToContinue,watch:preferences.modePaces?.watch,mode:$('#mode')?.value};setupBefore??=Object.fromEntries(SETUP.map(id=>[id,$('#'+id)?.value]));close();data().then(()=>launch())}
 $('#mr-go').onclick=startMatch;

 function launch(again=null){const nx=again||nextGame(M);if(!nx)return finish();const ids=[M.a,M.b],n=names();
  const sides=[null,null],sided=[null,null];
  if(M.side&&nx.index>0&&cardDb)for(const s of [0,1]){const r=sidePlanFor(SIDES,deckObj(ids[s]),ids[1-s],nx.first===s,cardDb);if(r.plan){sides[s]=r.plan;sided[s]={...r.plan,why:r.why}}}
  M.cur={index:nx.index,first:nx.first,sided,winner:null,turns:0,lp:null,hits:[],plays:[[],[]],used:new Set(),ctx:{name:c=>(db||cardDb)?.[c]?.name||null,chains:{},resolving:null,lastBoard:null,handTraps:HANDTRAPS},seen:false};
  queue=[];const opening=again?`Game ${nx.index+1} again · ${n[nx.first]} goes first.`:nx.index===0?`Game 1 · ${n[nx.first]} wins the toss and goes first.`:`Game ${nx.index+1} · ${n[nx.first]} goes first.`;
  const a=$('#deck-a'),b=$('#deck-b'),mode=$('#mode'),first=$('#first'),seat=$('#seat'),seed=$('#game-seed');
  if(!a||!$('#start')){notify('The match could not start; try again or choose a different matchup.',true);return}
  if(!$('#duel').hidden)($('#new')||$('#controls-new'))?.click();
  try{const v=$('#victory-scene');if(v?.open)v.close()}catch{}
  a.value=M.a;a.dispatchEvent(new Event('change'));b.value=M.b;b.dispatchEvent(new Event('change'));mode.value='watch';mode.dispatchEvent(new Event('change'));if(first)first.value=String(nx.first);if(seat){seat.value='0';seat.dispatchEvent(new Event('change'))}if(seed)seed.value='';setupSet=Object.fromEntries(SETUP.map(id=>[id,$('#'+id)?.value]));
  setPace(M.pace);{const lh=$('#learn-hold');if(lh?.checked){lh.checked=false;lh.dispatchEvent(new Event('change'))}}/* dot's triage: Learn hold pauses Watch after every play */globalThis.__ddlTheatre=null;globalThis.__ddlMatchup={sides};globalThis.__ddlClipPolicy=M.pace==='watch'?{max:1,used:0,allow:new Set(ids.map(id=>DECKS.find(d=>d.id===id)?.boss).filter(Boolean))}:{max:0,used:0,allow:new Set()};/* one signature clip (each deck's boss) per duel at Watch; none at Quick / Results */document.body.classList.add('in-matchup');bar.hidden=false;head();say(opening);
  showCover(`Setting up Game ${nx.index+1}…`);$('#start').click()}
 /* 5 Dec (Seto RELAY-508 #1): at Watch pace game 1's final board/log stayed on screen under the Game 2 heading until the new
    duel's first state arrived. Cover the field until the new game's first state is seen (or 25 s, whichever comes first). */
 const cover=document.createElement('div');cover.id='mr-cover';cover.hidden=true;cover.setAttribute('role','status');document.body.append(cover);let coverT=0;
 function showCover(t){cover.textContent=t;cover.hidden=false;clearTimeout(coverT);coverT=setTimeout(hideCover,60000)/* 10 Dec: a slow start can take 45 s */}
 function hideCover(){cover.hidden=true;clearTimeout(coverT)}
 window.addEventListener('duel-slow',e=>{if(M&&!cover.hidden&&!cover.querySelector('small')){const n=document.createElement('small');n.textContent=e.detail?.message||'';cover.append(n)}});/* 10 Dec: a slow start says so under "Setting up Game 1…" */

 function finish(){hideCover();panel.onpointerdown=null;panel.onscroll=null;const s=summarize(M,names());try{panel.close()}catch{}
  const g=s.games.map(x=>`<li><b>Game ${x.n}:</b> ${esc(x.winner)}${x.winner==='Draw'?'':' wins'} · ${esc(x.first)} went first · ${x.turns} turns · final LP ${x.lp?.join(' / ')||'?'}${x.reason?' · '+esc(x.reason):''}${(x.sided||[]).some(Boolean)?' · sided':''}</li>`).join('');
  panel.innerHTML=`<p class="eyebrow">MATCH SUMMARY</p><h2>${s.winnerName?esc(s.winnerName)+' wins the match':'The match ends in a draw'}</h2><p class="mr-big">${esc(names()[0])} ${s.score[0]} – ${s.score[1]} ${esc(names()[1])}</p><ol class="mr-games">${g}</ol>
${s.turning?`<h3>Turning point</h3><p>Game ${s.turning.game}, turn ${s.turning.turn}: the largest recorded damage swing was ${s.turning.amount} LP${s.turning.text?' — '+esc(s.turning.text.replace(/[.!]+$/,'')):''}.</p>`:''}
${s.key.length?`<h3>Most-played cards for ${esc(s.winnerName)}</h3><ul class="mr-key">${s.key.map(k=>`<li>${esc(k.name)} <span class="muted">· played ${k.count}×</span></li>`).join('')}</ul>`:''}
<div class="mr-actions"><button type="button" data-mr="again" class="primary">↺ Watch the match again</button><button type="button" data-mr="room">⚔ New matchup</button><button type="button" data-mr="leave">Back</button></div>
${momentList(M.a,M.b)}`;
  M.done=true;try{panel.showModal()}catch{panel.setAttribute('open','')}panel.scrollTop=0}

 /* 10 Dec: a game that stops (the computer players could not start, or the duel stopped part-way) is not scored. It is played again once by itself with
    the same deck going first; if it stops again, the player chooses. Before, the bar kept saying a game was on and nothing moved. */
 function stopped(){const g=M?.cur;if(!g||M.done||g.over)return;g.over=true;clearTimeout(g.dog);queue=[];const again={index:g.index,first:g.first};M.stops=(M.stops||0)+1;
  if(M.stops<2){say(`Game ${g.index+1} stopped. Starting it again…`);showCover(`Starting Game ${g.index+1} again…`);const m=M;setTimeout(()=>{if(M===m&&M.cur===g)launch(again)},1500);return}
  hideCover();const n=names();M.again=again;panel.onpointerdown=null;panel.onscroll=null;
  panel.innerHTML=`<p class="eyebrow">GAME ${g.index+1} STOPPED</p><h2>Game ${g.index+1} couldn’t finish</h2><p class="mr-big">${esc(n[0])} ${M.score[0]} – ${M.score[1]} ${esc(n[1])}</p><p>The computer players stopped working twice, so this game isn’t counted. Closing other tabs or apps can help.</p><div class="mr-actions"><button type="button" data-mr="retry" class="primary">↺ Try Game ${g.index+1} again</button><button type="button" data-mr="leave">✕ End match</button></div>`;
  try{panel.showModal()}catch{panel.setAttribute('open','')}panel.scrollTop=0}
 window.addEventListener('duel-stopped',()=>{if(M&&!globalThis.__ddlTheatre)stopped()});

 function between(){const n=names(),g=M.cur,nx=nextGame(M);if(!nx)return finish();
  const preview=[0,1].map(s=>{if(!M.side||!cardDb)return '';const r=sidePlanFor(SIDES,deckObj([M.a,M.b][s]),[M.a,M.b][1-s],nx.first===s,cardDb);return r.plan?`<li><b>${esc(n[s])} sides in ${r.plan.in.length+' '+(r.plan.in.length===1?'card':'cards')}:</b> in ${esc(countList(r.plan.in))}; out ${esc(countList(r.plan.out))}. <span class="muted">${esc(r.why)}</span></li>`:`<li><b>${esc(n[s])}</b> keeps its Main Deck for this game.</li>`}).join('');
  panel.innerHTML=`<p class="eyebrow">GAME ${g.index+1} RESULT</p><h2>${g.winner==null?'Game '+(g.index+1)+' ends in a draw':esc(n[g.winner])+' wins game '+(g.index+1)}</h2><p class="mr-big">${esc(n[0])} ${M.score[0]} – ${M.score[1]} ${esc(n[1])}</p><p>${g.turns} turns · final LP ${g.lp?.join(' / ')}${g.reason?' · '+esc(g.reason):''}</p>
<h3>Game ${nx.index+1}: ${esc(n[nx.first])} goes first</h3>${M.side?`<ul class="mr-side">${preview}</ul>`:''}<div class="mr-actions"><button type="button" data-mr="next" class="primary">▶ Watch game ${nx.index+1} <span class="mr-count"></span></button><button type="button" data-mr="end">✕ End match</button></div>`;
  try{panel.showModal()}catch{panel.setAttribute('open','')}panel.scrollTop=0;/* 10 Dec 23:00: on a short screen opening the panel focused its button, which scrolled the result out of view and counted as the player's own scroll, so game 2 never started by itself */
  /* 4 Dec 22:30 (Seto playtest via dot: "about five seconds, couldn't read the Side cards"): 15 s at Watch, 10 s otherwise,
     and any touch or scroll on the panel stops the countdown so the player starts the next game when ready */
  let left=M.pace==='watch'?15:10,held=false;const c=panel.querySelector('.mr-count');
  const hold=()=>{if(held)return;held=true;if(c)c.textContent='(when you are ready)'};panel.onpointerdown=e=>{if(!e.target.closest?.('[data-mr]'))hold()};const shownAt=Date.now();panel.onscroll=()=>{if(Date.now()-shownAt>500&&panel.scrollTop>2)hold()};
  const t=setInterval(()=>{if(!panel.open||M?.cur!==g){clearInterval(t);return}if(held)return;left--;if(c)c.textContent='('+left+')';if(left<=0){clearInterval(t);panel.close();launch()}},1000);if(c)c.textContent='('+left+')'}

 function endMatch(){hideCover();M=null;queue=[];bar.hidden=true;document.body.classList.remove('in-matchup');globalThis.__ddlMatchup=null;globalThis.__ddlClipPolicy=null;restore();try{panel.close()}catch{}}
 /* 10 Dec: Escape on this panel used to close it and leave the match standing still. It now does what the panel offers: the next game, or leaving. */
 panel.addEventListener('cancel',e=>{e.preventDefault();(panel.querySelector('[data-mr=next]')||panel.querySelector('[data-mr=leave]'))?.click()});
 panel.addEventListener('click',e=>{const km=e.target.closest('[data-mr-moment]');if(km){watchMoment(km.dataset.mrMoment);return}const b=e.target.closest('[data-mr]');if(!b)return;const k=b.dataset.mr;
  if(k==='next'){panel.close();launch()}
  else if(k==='retry'){const again=M.again;M.stops=0;panel.close();launch(again)}
  else if(k==='again'){const keep={a:M.a,b:M.b,bestOf:M.bestOf,pace:M.pace,side:M.side,talk:M.talk};panel.close();M={...keep,score:[0,0],games:[],cur:null};launch()}
  else if(k==='room'){endMatch();($('#new')||$('#controls-new'))?.click();open()}
  else if(k==='end'||k==='leave'){endMatch();($('#new')||$('#controls-new'))?.click()}});
 bar.addEventListener('click',e=>{const b=e.target.closest('[data-mr]');if(!b||!M)return;
  if(b.dataset.mr==='end'){endMatch();($('#new')||$('#controls-new'))?.click();return}
  if(b.dataset.mr==='pace'){M.pace=M.pace==='watch'?'quick':M.pace==='quick'?'results':'watch';setPace(M.pace);if(M.pace!=='watch'&&globalThis.__ddlClipPolicy)globalThis.__ddlClipPolicy.max=0;head()}});
 // Leaving the duel any other way (New matchup, Combos) ends the match quietly.
 document.addEventListener('click',e=>{if(!M)return;const t=e.target.closest?.('#new,#controls-new,#theatre-open');if(t&&e.isTrusted)endMatch()},true);

 window.addEventListener('duel-state',e=>{const x=e.detail?.msg;if(!M||M.done||!M.cur||x?.type!=='state'||x.theatre)return;const g=M.cur,st=x.state;if(!st)return;
  if(!g.seen){if(st.turn>2||st.finished)return;g.seen=true;hideCover()}/* ignore a stale state from the previous game */
  if(g.winner!=null||g.over)return;
  const hooks=hooksFrom(x.events||[],g.ctx);
  for(const ev of x.events||[]){if(ev.type==='summon'&&g.ctx.name(ev.code))g.plays[ev.player]?.push(g.ctx.name(ev.code));if(ev.type==='activate'&&!ev.private&&g.ctx.name(ev.code))g.plays[ev.player]?.push(g.ctx.name(ev.code))}
  for(const h of hooks){if(h.event==='lpSwing')g.hits.push({seat:h.seat,amount:h.amount,turn:st.turn});
   if(!M.talk)continue;const ids=[M.a,M.b];const line=h.seat==null?null:pickLine(TALK,h,ids[h.seat],ids[1-h.seat],g.used);if(line){if(h.event==='lethal'){queue=[];say(line)}else{queue.push(line);if(queue.length>3)queue.shift()}if(h.event==='lpSwing')g.hits.at(-1).text=line}}
  g.ctx.lastBoard=st.players.map(p=>({monsters:(p.zones?.[4]||[]).filter(Boolean).length,cards:(p.zones?.[8]||[]).filter(Boolean).length}));
  g.turns=st.turn;
  /* 4 Dec 21:10 watchdog: an AI vs AI game can stop on a pause the player didn't ask for (e.g. "The computer's selection was
     rejected"). Resume it after 6 s; after 3 tries the game counts as stopped (see stopped(); no score). The player's own
     Pause (a tap in the last 10 s) is left alone. */
  clearTimeout(g.dog);if(x.paused&&!st.finished&&!x.human?.prompt){g.dog=setTimeout(()=>{if(!M||M.cur!==g||g.over||Date.now()-lastTouch<10000)return;
   g.stuck=(g.stuck||0)+1;if(g.stuck<=3){say('The computer paused; carrying on.');$('#pause')?.click();return}
   stopped()},6000)}
  if(st.finished){g.over=true;g.winner=st.winner??null;g.lp=st.players.map(p=>p.lp);g.reason=WIN_REASON[st.winReason]||null;if(g.winner!=null)M.score[g.winner]++;M.games.push(g);M.stops=0;head();
   setTimeout(()=>{if(M&&M.cur===g){try{const v=$('#victory-scene');if(v?.open)v.close()}catch{}between()}},M.pace==='results'?1200:M.pace==='quick'?3500:6000)}});
 return {get match(){return M}};
}
