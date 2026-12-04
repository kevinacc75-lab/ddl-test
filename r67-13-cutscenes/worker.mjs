import {applyConcede,concedeRecord,restoreConcede} from './concede-record.mjs';import {HumanResponseBridge} from './human-flow.mjs';
import {WorkerPauseOwners} from './human-holds.mjs';
import {exportSeatContext,safeView} from './ai/knowledge.mjs';
import {Duel,M} from './duel.mjs';
import {sumSelections} from './pilot.mjs';
import {playRoute,sidedDeck,fieldSnapshot} from './combo-theatre.mjs';/* M2 Combo Theatre: a recorded route plays as the 'pilot' of both seats */
let theatre=null;/* {id,title,responses,bounds,captions} while a Theatre route is loaded */
/* 5 Dec (dot's LEAD job, Guided Duel lesson 1): a route whose steps carry choiceAt is a Guided lesson. Playback stops BEFORE
   each cue's response; only the learner's own pick (an engine-offered option whose response is the verified recorded one)
   is sent. Wrong picks are never sent. 'Show me' plays the recorded step as a labelled demo that is never credited. */
const keyOf=o=>JSON.stringify(o,Object.keys(o||{}).sort());const typeName=t=>Object.keys(M).find(k=>M[k]===t);
function guidedCue(){if(!theatre?.cues)return null;const at=duel.responseHistory.length;return theatre.cues.find(c=>c.at===at)||null}
function guidedHold(){const c=guidedCue();return !!c&&!theatre.solved.has(c.at)&&theatre.demoAt!==c.at}
function guidedView(){if(!theatre?.cues)return null;const at=duel.responseHistory.length,c=guidedCue(),m=duel.prompt;let cue=null;
 if(c&&m){const labels=duel.choices(m).map(o=>o.label);cue={at:c.at,seatOk:m.seat===theatre.seat,kindOk:typeName(m.type)===c.kind,labels}}
 let end=null;if(at>=theatre.responses.length){const f=fieldSnapshot(duel,theatre.seat),e=theatre.end||{};const mon=f.monsters.find(x=>x&&x.name===e.monsterFaceUp);const lp0=theatre.startLp??8000;
  end={monsterFaceUp:!!mon&&(mon.position&5)!==0,spellSet:f.spells.includes('(set) '+e.spellSet),damage:lp0-duel.lp[1-theatre.seat]}}
 return {cues:theatre.cues.map(c=>c.at),solved:[...theatre.solved],demoAt:theatre.demoAt,cue,end,reject:theatre.reject||null}}
import {createOptimalPilots as createPilots} from './optimal-pilot.mjs';
import {AI_MODES,aiModeOf,setAiMode} from './ai/midgame-flags.mjs';
import {carryRemovalIntent} from './ai/midgame-rules.mjs';
import {WindBotPilot,loadWindBot,windBotFor} from './windbot/pilot.mjs';
// r37 (Kevy 7 Nov 21:57 AEDT): each AI seat can be piloted by our AI or by WindBot, the open-source scripted EDOPro bot
// (dist/windbot/pilot.mjs). WindBot gets every engine message the EDOPro way through the core's raw message hook.
let pilotKinds=['ai','ai'],windBots=[null,null];
function disarmWindBots(){for(const b of windBots)b?.close();windBots=[null,null];globalThis.__ocgRawHook=null}
async function armWindBots(decks,seed,first){disarmWindBots();const want=[0,1].filter(s=>pilotKinds[s]==='windbot'&&aiSeat(s)&&windBotFor(decks[s]?.id));if(!want.length)return;
 const exports=await loadWindBot(duel.db),counts=[0,1].map(t=>{const s=t===0?first:1-first;return [decks[s].main.length,decks[s].extra.length]});/* engine team 0 = the seat that goes first */
 for(const s of want){const p=new WindBotPilot({seat:s,seed,deck:decks[s],exports});await p.attach(duel,s===first?0:1);windBots[s]=p}
 globalThis.__ocgRawHook=(h,raw)=>{if(h!==duel?.handle)return;for(const p of windBots)p?.batch(duel,raw,counts)}}
const withWindBots=list=>list.map((p,s)=>windBots[s]||p);
let aiMode='classic';/* r36 AI selector: Enhanced (the page default since r36) / Classic, fixed per duel; a start or replay without a mode is Classic */
const BUILD='ddl-test r67.13 iconic-card video cut scenes (T8) on r67.12 on r65.1 choice list no longer covered on r65 answer checks tightened on r64 Sky Striker AI fixes on r63 answer checks + grouped copies on r62 calmer chain scenes on r61 one decision area on r60.1 response-window safety fix on r60 clearer duel screen + review fixes on r59 offline fix + review fixes on r58.3 waiting label kept on r58.2 phone loading fix on r58.1 focus fix on r58 Learn design + review fixes on r57 Choke Point Lab (CP-001) on r56 RD-005 Fire Dance lesson on r55 deck brains v1.1 + RD-004 on r54 Guided Duel coach + Learn music + AI-1 search hold fix on r53 learning mode (Ruling Desk) on r52 boss showcase title + pile effect menu + polish on r51 standard field layout on r50 Lapis & Gold look on r49.1 Gold Sarcophagus art fix on r49 mobile layout (phone portrait, tablets; one response control) on r48.1 retry fix (an automatic answer is offered once) on r48 play comfort (No response, chain setting, auto-place, gold aura) + concession in replays + S1 position rule on r47 battle/chain rule fix + Concede on r46 AI WindBot port + victory boss art on r45 AI v4 on r44 Aurora boss art on r43 Aurora P1 / r42 Branded MetaGamesGX 41 budget Extra (Alba-Lenatus + Sanctifire) TEST 2026-11-13-r51-field';/* replay build identity = the sw.js cache name of this publish; the review manifest maps it to the served tree hash */
import {readCompressed} from './load.mjs';
import {displayAliases,makeAliasText,aliasStateMessage,aliasReplyResult,aliasExport} from './display-names.mjs';
// T12 r2 (RELAY-352 item 3, RELAY-353): the duel keeps the bundled card names (the engine, the AI book and name lookups
// read them). What leaves this worker for the screen or the text export gets the printed TCG name from the passcode-keyed
// aliases in text-overrides-tcg.json (display-names.mjs). No file or a bad file: no alias, names as before.
// r3 (RELAY-358): named display fields only; ids, the raw prompt, the human envelope and match data pass through unchanged.
let aliasText=null,aliasLoad=null;
const ensureAliases=()=>aliasLoad??=fetch('text-overrides-tcg.json',{signal:AbortSignal.timeout(15000)}).then(r=>r.ok?r.json():null).catch(()=>null).then(o=>{const list=displayAliases(duel?.db,o&&typeof o.cards==='object'?o.cards:null);aliasText=list.length?makeAliasText(list):null});
const shown=m=>aliasStateMessage(m,aliasText);
import {presentationBatches,visiblePresentationEvents,ChainDirector} from './event-data.mjs';
// r35 item 8 (RELAY-046 Tap B, Seto 27 Oct 10:10): deck-shuffle capture on the one real duel (see shuffle-tap.mjs).
import {ShuffleTap} from './shuffle-tap.mjs';const shuffleTap=new ShuffleTap({shuffleType:M.SHUFFLE_DECK});
// r36 (Kevy 29 Oct 14:29, coin flip cutscene): coin-toss / dice-roll capture on the same one real duel, same conditions (see coin-tap.mjs).
import {CoinTap} from './coin-tap.mjs';const coinTap=new CoinTap({coinType:M.TOSS_COIN,diceType:M.TOSS_DICE,optionType:M.SELECT_OPTION});
const humanBridge=new HumanResponseBridge(),pauseOwners=new WorkerPauseOwners();let interactionProtocol=1,lastHumanState=null;
function resetHumanTransport(session=humanBridge.clientSession){humanBridge.reset(session);pauseOwners.reset(humanBridge.epoch,paused);lastHumanState=null}
function rejectHumanReply(x,reason){postMessage(aliasReplyResult({type:'human-reply-result',clientSession:humanBridge.clientSession,requestId:x.human?.requestId,accepted:false,reason,current:lastHumanState?{...lastHumanState,events:[],shuffle:lastHumanState.shuffle&&{...lastHumanState.shuffle,shuffles:[]},coin:lastHumanState.coin&&{...lastHumanState.coin,tosses:[]},human:{...lastHumanState.human,stateSeq:++humanBridge.stateSeq}}:null},aliasText))}
const director=new ChainDirector();let preset='learning',tapToContinue=false,chainFlow=true,chainView;let duel,view=0,mode='play',study=false,paused=false,timer,delay=1200,loading,disabled=false,generation=0;
let concession=null;/* r48: the saved terminal concession, if any */let replayHistory=[],dealHand=false;let pilots=[],matchInfo=null,plan,thoughts=[],thoughtSeq=0,deliveredSeq=0,presentationUntil=0,presentationPending=false,cinematics=true,motion=false,pace=1,learnHold=false,effectPace='readable';
const aiSeat=p=>mode==='watch'||(mode==='play'&&p!==view);
let thinkWorker,thinking=null,thinkId=0,thinkTimeout,thinkTimes=[],thinkReady;
// Round 2b (Seto rulings 1-3): think-ahead on a settled position while the scene plays; pace sets how long the
// AI may think, never how much work it does. Learning/Study: up to 4 s (never less than Normal); Duel/Broadcast:
// 1.5 s of visible wait after the scene ends; Instant: 0.4 s. searchRoots counts this duel's searches per seat so a
// lost or rewound world pool is flagged as a cut lineage.
let presentationDoneAt=0,searchRoots=[0,0],duelSerial=0,skipCutins=false;
// Shared deadline (where the browser allows SharedArrayBuffer): a skipped scene shortens the AI worker's own deadline
// too, so a stale think can't hold the AI worker past the new deadline. Without it, the AI worker keeps the deadline it
// was given; the duel never waits longer, but the next decision may fall back to the public-information pick.
const deadlineBox=typeof SharedArrayBuffer==='function'?new Int32Array(new SharedArrayBuffer(8)):null,deadlineBase=Date.now();
const paceKind=()=>preset==='instant'?'instant':preset==='learning'||delay>=4000?'study':'normal';
// r29 (Kevy 22 Oct 13:06: "have the learning mode mimic this time frame ... the feel of watching a true to life game";
// Duel "happy to add 1-2 seconds"): human-paced decisions. A pause before the AI's choice is shown, sized like a
// person's thinking time (Konami Swiss rounds: 50 min per best-of-3; Master Duel: 300 s bank, +60 s own turn, +30 s
// opponent turn). Pace only: the AI's work (node budget) is unchanged, so every preset plays the same moves (Round 2b
// ruling). Broadcast / Instant: no pause. Nothing to decide (one legal choice) = no pause, as Master Duel auto-passes.
export const HUMAN_MS={learning:{auto:0,mechanical:600,quick:1500,pick:2000,step:3000,big:6000},duel:{auto:0,mechanical:0,quick:0,pick:0,step:0,big:1000}};
let humanFirsts=new Set();
export function decisionClass(d,seat){const p=d.prompt;if(!p)return 'auto';let n=0;try{n=safeView(d,seat).choices().length}catch{n=2}if(n<=1)return 'auto';
 if([M.SELECT_PLACE,M.SELECT_DISFIELD,M.SELECT_POSITION].includes(p.type))return 'mechanical';
 if(p.type===M.SELECT_CHAIN)return d.active===seat?'quick':'step';/* a hand trap in hand: a real pause on the opponent's turn */
 if(p.type===M.SELECT_IDLECMD||p.type===M.SELECT_BATTLECMD){const key=d.turn+':'+seat+':'+p.type;if(!humanFirsts.has(key)){humanFirsts.add(key);return 'big'}return 'step'}/* planning the turn / the first attack */
 if([M.SELECT_EFFECTYN,M.SELECT_YESNO].includes(p.type))return 'quick';return 'pick'}
let humanPending=null;/* {revision, ms, started} for the decision being shown */
// r32 (ChatGPT review F3/F4): Learning's hold is a minimum that the AI's thinking runs inside (human thinking time);
// Duel's +1 s on big decisions is ADDED after the normal step timer, once the plan is ready, so thinking time can't
// absorb it. A preset change mid-decision recomputes the pending hold (Instant / Broadcast drop it).
const ADDED_HOLD={duel:true};
const newHumanHold=()=>{const cls=decisionClass(duel,duel.prompt.seat);return {revision:duel.revision,cls,ms:(HUMAN_MS[preset]||{})[cls]||0,started:Date.now(),add:!!ADDED_HOLD[preset],dueAt:null}};/* decisionClass marks the turn's first plan as 'big', so it is called once per decision */
const humanWait=()=>humanPending&&humanPending.revision===duel?.revision&&!humanPending.add?Math.max(humanPending.started,presentationDoneAt)+humanPending.ms-Date.now():0;
const addedWait=stepMs=>{const h=humanPending;if(!h||h.revision!==duel?.revision||!h.add||!(h.ms>0))return 0;if(h.dueAt==null)h.dueAt=Date.now()+Math.max(stepMs,presentationUntil-Date.now(),0)+h.ms;return h.dueAt-Date.now()};
const rehold=()=>{const h=humanPending;if(!h||h.revision!==duel?.revision)return;const ms=(HUMAN_MS[preset]||{})[h.cls]||0;Object.assign(h,{ms,add:!!ADDED_HOLD[preset],dueAt:null})};
const thinkDeadline=started=>{const kind=paceKind(),visibleStart=Math.max(started,presentationPending?presentationUntil:presentationDoneAt);return kind==='instant'?started+400:kind==='study'?Math.max(started+4000,visibleStart+1500):visibleStart+1500};
function cancelThink(terminate=true){clearTimeout(thinkTimeout);thinkWorker?.postMessage({type:'cancel',id:thinking?.id});if(terminate){thinkWorker?.terminate();thinkWorker=null;thinkReady=null}thinking=null}
function warmThinkWorker(){if(typeof Worker==='undefined')return Promise.resolve();if(thinkReady)return thinkReady;thinkWorker??=new Worker('ai/ai-worker.mjs',{type:'module'});thinkReady=new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('AI worker preparation timed out')),15000);thinkWorker.onmessage=({data:x})=>{if(x.type==='ready'){clearTimeout(timeout);resolve()}else if(x.type==='error'){clearTimeout(timeout);reject(Error(x.message))}};thinkWorker.onerror=e=>{clearTimeout(timeout);reject(Error(e.message||'AI worker preparation failed'))};thinkWorker.postMessage({type:'warm'})});return thinkReady}
function planned(){
 if(!duel?.prompt||disabled)return null;if(plan?.revision===duel.revision)return plan;
 if(theatre){const i=duel.responseHistory.length;if(i>=theatre.responses.length)return null;plan={seat:duel.prompt.seat,revision:duel.revision,response:theatre.responses[i],theatre:true,reason:['Combo Theatre','Recorded route step']};return plan}
 if(pilots[duel.prompt.seat]?.kind==='windbot'){if(thinking)cancelThink(false);humanPending=newHumanHold();plan=pilots[duel.prompt.seat].plan(duel);return plan}/* r37: WindBot answers at once, in this worker */
 if(typeof Worker==='undefined'){humanPending=newHumanHold();plan=pilots[duel.prompt.seat].plan(duel);return plan}
 if(thinking?.revision===duel.revision)return null;if(thinking)cancelThink(false);
 let bestAggregated=null,lastProgress=null;humanPending=newHumanHold();const publicDecision=pilots[duel.prompt.seat].base(safeView(duel,duel.prompt.seat));const id=++thinkId,revision=duel.revision,seat=duel.prompt.seat,started=Date.now(),deadlineAt=thinkDeadline(started),capMs=deadlineAt-started;thinking={id,revision,started,deadlineAt};if(deadlineBox){Atomics.store(deadlineBox,1,deadlineAt-deadlineBase);Atomics.store(deadlineBox,0,id)}
 const searchRoot=[M.SELECT_IDLECMD,M.SELECT_BATTLECMD,M.SELECT_CHAIN].includes(duel.prompt.type)&&safeView(duel,seat).choices().length>1,priorSearchRoots=searchRoot?searchRoots[seat]++:searchRoots[seat];
 thinkWorker??=new Worker('ai/ai-worker.mjs',{type:'module'});
 const metric=stats=>postMessage({type:'ai-think-metric',preset:paceKind(),thinkMs:Date.now()-started,visibleWaitMs:presentationPending?0:Math.max(0,Date.now()-Math.max(started,presentationDoneAt)),capMs,seed:matchInfo.seed,decision:duel.responseHistory.length,seat,promptType:duel.prompt.type,isSearchRoot:[M.SELECT_IDLECMD,M.SELECT_BATTLECMD,M.SELECT_CHAIN].includes(duel.prompt.type)&&safeView(duel,seat).choices().length>1,stats});
 const fallback=()=>{if(thinking?.id!==id||duel.revision!==revision)return;cancelThink(false);plan=bestAggregated?.plan||publicDecision;if(bestAggregated&&aiMode==='enhanced')plan=carryRemovalIntent(plan,publicDecision,seat);/* r36 B1 worker-state (RELAY-108): the capped plan keeps the matching baseline intent */if(bestAggregated){plan.search={...bestAggregated.stats,capped:true,status:(bestAggregated.stats.matchedWorlds??bestAggregated.stats.determinizations)>=16?'full':'reduced'};duel.record('think-cap: best action aggregated over '+bestAggregated.stats.aggregatedWorlds+' sampled worlds','guard')}else{duel.record('info-set fallback: fewer than eight aggregated worlds at '+capMs+'ms cap; public-information decision','guard');plan.search={...(lastProgress||{}),nodes:lastProgress?.nodes||0,determinizations:lastProgress?.determinizations||0,aggregatedWorlds:0,status:'fallback',capped:true}}if(duel.log.at(-1))duel.log.at(-1).reason=bestAggregated?'think-cap':'public-information fallback';metric(plan.search);send()};
 thinkWorker.onmessage=({data:x})=>{if(thinking?.id!==id||x.id!==id||x.revision!==revision||duel.revision!==revision)return;if(x.type==='progress'){lastProgress=x.stats;if(x.stats?.aggregatedWorlds>=8&&x.plan)bestAggregated=x;postMessage({type:'ai-progress',revision,stats:x.stats});return}if(x.type==='error'){fallback();return}if(x.type==='decision'){thinkTimes.push(Date.now()-started);thinkTimes=thinkTimes.slice(-15);for(const entry of x.guards||[])if(!duel.log.some(e=>e.kind==='guard'&&e.actionIndex===entry.actionIndex&&e.text===entry.text))duel.log.push(entry);plan=x.plan;metric(x.stats);cancelThink(false);send()}};
 thinkWorker.onerror=fallback;thinking.fallback=fallback;thinkTimeout=setTimeout(fallback,Math.max(0,deadlineAt-Date.now()));
 thinkWorker.postMessage({type:'think',id,revision,startedAt:started,seatContext:exportSeatContext(duel,seat),seed:matchInfo.seed,first:matchInfo.first,seat,capMs,deadlineAt,deadlineBox,deadlineBase,priorSearchRoots,duelId:duelSerial,aiSeats:mode==='watch'?2:1,poolSize:mode==='watch'?10:16/*Seto 14 Oct: Watch (both seats AI) 10 worlds (~35 MB of its 40 MB share); Play 16*/,nodeBudget:preset==='instant'?40:400,doctrine:matchInfo.doctrine,decisionCount:pilots[seat].decisions,aiMode,midgame:AI_MODES[aiMode],pendingRemoval:aiMode==='enhanced'?pilots[seat].pendingRemoval??null:null});return null;
}

function send(){
 if(!duel?.handle)return;
 if(mode==='manual'&&duel.prompt)view=duel.prompt.seat;
 const hideOpp=!!theatre?.cues&&!study/* 5 Dec: a Guided lesson shows the learner's view only (their Set card stays face-down) */,snap=duel.snapshot(view,!hideOpp&&(study||mode==='watch')),m=duel.prompt,isAi=!!m&&aiSeat(m.seat);
 const spanFrom=deliveredSeq+1,events=visiblePresentationEvents(duel.events.filter(e=>e.id>deliveredSeq),view,{study,mode:hideOpp?'play':mode}),eventSpan={from:spanFrom,to:duel.eventSeq,complete:duel.eventSeq<spanFrom||(duel.events[0]?.id??Infinity)<=spanFrom};/* r67 (ChatGPT r67 review: completeness discriminator): which event ids this message covers and whether the 120-entry ring still held all of them. Ids already travel with the events, so this reveals nothing new; a gap the visibility filter made is inside the span, a gap from a rewind or load is between spans */deliveredSeq=duel.eventSeq;
 const duration=director.ingest(events,duel.db,{cinematics,skipCutins,motion,pace,effectPace,preset,chainView:chainView==='auto'?undefined:chainView,tapToContinue,chainFlow,deferResolution:true}).reduce((sum,b)=>sum+b.duration,0);if(duration){presentationUntil=Math.max(Date.now(),presentationUntil)+duration;presentationPending=true;}
 const multi=m&&[M.SELECT_CARD,M.SELECT_TRIBUTE,M.SELECT_SUM,M.SELECT_COUNTER,M.ANNOUNCE_RACE,M.ANNOUNCE_ATTRIB].includes(m.type);
 if(!pauseOwners.owners.size)pauseOwners.base=paused;
 const human=interactionProtocol===2?{...humanBridge.issue({revision:duel.revision,seat:m?.seat,prompt:m,ai:isAi,disabled,finished:duel.finished}),pauseOwners:[...pauseOwners.owners],basePaused:pauseOwners.base}:undefined;
 const message={type:'state',theatre:theatre?{id:theatre.id,title:theatre.title,at:duel.responseHistory.length,bounds:theatre.bounds,captions:theatre.captions,total:theatre.responses.length,guided:guidedView()}:null,human,lastEventId:deliveredSeq,eventSpan,shuffle:shuffleTap.drain(),coin:coinTap.drain(),state:{...snap,logBase:Math.max(0,duel.log.length-snap.log.length),prompt:isAi?null:m},events,match:matchInfo,title:isAi?pilots[m.seat].name+' is choosing its next play':duel.title(),description:!isAi&&m?.description?duel.description(m.description):'',choices:isAi?[]:duel.choices(),multi:!!multi,ai:isAi,paused,view,mode,study,disabled,sums:!isAi&&m?.type===M.SELECT_SUM?sumSelections(m):[],coach:mode==='watch'?{pilots:pilots.map(p=>p.info()),intent:isAi?planned():null,last:thoughts.at(-1)||null,history:thoughts.slice(-24),delay}:null};lastHumanState=message;postMessage(shown(message));
 schedule();
}
function schedule(){clearTimeout(timer);if(!duel?.handle)return;/* r36.1: a stopped duel (New) has no engine handle; a settings message must not plan on it */if(duel?.prompt&&aiSeat(duel.prompt.seat)&&!paused&&!duel.finished&&!disabled&&presentationPending)planned();if(duel?.prompt&&aiSeat(duel.prompt.seat)&&!paused&&!duel.finished&&!disabled&&!presentationPending){planned();if(thinking)return;const stepMs=delay<=700&&![M.SELECT_IDLECMD,M.SELECT_BATTLECMD,M.SELECT_CHAIN,M.SELECT_EFFECTYN,M.SELECT_YESNO].includes(duel.prompt.type)?Math.min(delay,65):delay;timer=setTimeout(step,Math.max(stepMs,presentationUntil-Date.now(),humanWait(),addedWait(stepMs)))}}

function step(){
 try{
  if(theatre&&duel.responseHistory.length>=theatre.responses.length){paused=true;send();return}
  if(guidedHold()){paused=true;pauseOwners.manual(true);send();return}/* 5 Dec: Guided lesson waits for the learner at a cue */
  const decision=planned();if(!decision&&thinking)return;if(!decision){paused=true;postMessage({type:'notice',message:'This pilot needs help with this choice. Take control of this seat to continue.'});send();return}
  const before=duel.retries;duel.respond(decision.response);if(duel.retries===before&&!decision.theatre)pilots[decision.seat].observe(decision);plan=null;if(theatre&&theatre.bounds.includes(duel.responseHistory.length)&&(!theatre.cues||theatre.demoAt!=null))paused=true;/* M2: pause after each captioned step (a Guided lesson pauses at its cues instead, or after a Show me demo step) */
  replayHistory=duel.responseHistory.slice();thoughts.push({...decision,id:++thoughtSeq,accepted:duel.retries===before});if(thoughts.length>2000)thoughts.shift();
  if(duel.retries>before){paused=true;postMessage({type:'notice',message:'The computer’s selection was rejected. Take control to choose the required cards.'})}
  if(mode==='watch'&&learnHold)paused=true;
  send();
 }catch(e){disabled=true;paused=true;shuffleTap.disarm();coinTap.disarm();postMessage({type:'error',message:e.message});send()}
}
onmessage=async ({data:x})=>{try{
 if(interactionProtocol===2&&['pause','step','control','rewind'].includes(x.type)&&(x.clientSession!==humanBridge.clientSession||x.epoch!==humanBridge.epoch))return;
 if(x.type==='load-library'){postMessage({type:'load-progress',message:'Decompressing card library…'});postMessage({type:'library',db:await readCompressed('cards.json.gz')});return}
 if(x.type==='start'){shuffleTap.reset();coinTap.reset();interactionProtocol=x.interactionProtocol===2?2:1;resetHumanTransport(typeof x.clientSession==='string'?x.clientSession:'');cancelThink();searchRoots=[0,0];presentationDoneAt=0;duelSerial++;humanFirsts=new Set();
  director.reset();preset=x.preset||'learning';tapToContinue=!!x.tapToContinue;chainFlow=x.chainFlow!==false;chainView=x.chainView;const run=++generation;clearTimeout(timer);disabled=false;paused=!!x.dealHand;dealHand=!!x.dealHand;replayHistory=[];concession=null;view=x.view;mode=x.mode;study=x.study;delay=x.delay||2200;cinematics=x.cinematics!==false;skipCutins=!!x.skipCutins;motion=!!x.motion;pace=x.pace||1;effectPace=x.effectPace||'readable';learnHold=!!x.learnHold;thoughts=[];thoughtSeq=0;plan=null;deliveredSeq=0;presentationUntil=0;presentationPending=false;
  if(!duel){postMessage({type:'load-progress',message:'Loading native effect scripts…'});loading??=Promise.all([readCompressed('cards.json.gz'),readCompressed('scripts.json.gz')]).then(async([db,scripts])=>Duel.create(db,scripts)).catch(e=>{loading=null;throw e});duel=await loading}await ensureAliases();shuffleTap.install(duel);coinTap.install(duel);await warmThinkWorker();
  if(Array.isArray(x.matchup?.sides)&&!x.theatre)x.decks=x.decks.map((d,i)=>{try{return x.matchup.sides[i]?sidedDeck(d,x.matchup.sides[i],duel.db):d}catch{return d}});/* a plan that doesn't fit this deck version plays unsided instead of stopping the game *//* M4 Matchup Room (4 Dec): games 2-3 play with a sided copy; nothing is saved */
  pilotKinds=[0,1].map(s=>x.pilots?.[s]==='windbot'?'windbot':'ai');try{await armWindBots(x.decks,x.seed,x.first)}catch(e){disarmWindBots();pilotKinds=['ai','ai'];postMessage({type:'notice',message:'WindBot could not start in this browser ('+e.message+'). Our AI pilots both seats.'})}
  if(run!==generation){disarmWindBots();return}theatre=null;let deckOrders=null;
  if(x.theatre){const res=await playRoute(x.theatre,{db:duel.db,scripts:duel.scripts,deck:x.decks.find(d=>d.id===x.theatre.deck)||x.decks[0],opp:x.decks.find(d=>d.id!==x.theatre.deck)||x.decks[1],duel})/* 3 Dec: route deck found by id, so a going-second route can sit in seat 2 */;if(!res.ok)throw Error('This combo route did not play on the rules engine: '+res.error);deckOrders=res.deckOrders;if(x.theatre.side&&res.decks)x.decks=res.decks;/* 4 Dec: a sided route plays with its swapped copy; nothing is saved */x.seed=res.seed;x.first=res.first;theatre={id:x.theatre.id,title:x.theatre.title,responses:res.responses,bounds:res.frames.filter(f=>f.step>=0).map(f=>f.at),captions:x.theatre.steps.map(s=>s.caption)};if(x.theatre.guided&&x.theatre.steps.every(s=>s.choiceAt)){theatre.cues=x.theatre.steps.map(s=>({at:s.choiceAt.responseIndex,kind:s.choiceAt.prompt,label:s.choiceAt.match?.label}));theatre.solved=new Set();theatre.demoAt=null;theatre.seat=res.seat;theatre.end=x.theatre.guided.end||null}paused=true}
  if(run!==generation){disarmWindBots();return}duel.start(x.decks,{seed:x.seed,first:x.first,deckOrders});if(Array.isArray(x.responses)){for(const r of x.responses){if(duel.finished)break;duel.respond(r);if(duel.retries)throw Error('Saved replay selection rejected')}paused=true;replayHistory=duel.responseHistory.slice();concession=restoreConcede(duel,x.concede,x.responses.length);/* r48 */deliveredSeq=duel.eventSeq}shuffleTap.arm();coinTap.arm();aiMode=aiModeOf(x.aiMode);setAiMode(aiMode);pilots=withWindBots(createPilots({seed:x.seed,doctrine:x.doctrine!==false,nodeBudget:preset==='instant'?40:400}));matchInfo={deckOrders,seed:x.seed,first:x.first,styles:pilots.map(p=>p.kind==='windbot'?'windbot':'optimal'),variation:'none',doctrine:x.doctrine!==false,strategy:'optimal',aiMode,pilots:pilots.map(p=>p.info())};send();
 }else if(x.type==='reply'){
  if(interactionProtocol===2){const checked=humanBridge.check(x,{prompt:duel?.prompt,choices:duel?.choices()||[],sums:duel?.prompt?.type===M.SELECT_SUM?sumSelections(duel.prompt):[]});if(!checked.ok){rejectHumanReply(x,checked.reason);return}if(pauseOwners.owners.size){humanBridge.used=null;rejectHumanReply(x,'Close the reading panel before submitting.');return}}
  cancelThink();if(disabled)throw Error('This duel is stopped. Start a new duel.');const retries=duel.retries;duel.respond(x.response,x.revision);if(interactionProtocol===2)humanBridge.ack={requestId:x.human.requestId,accepted:duel.retries===retries};replayHistory=duel.responseHistory.slice();plan=null;send()
 }
 else if(x.type==='human-hold'){if(interactionProtocol!==2||x.clientSession!==humanBridge.clientSession||!pauseOwners.change(x))return;paused=pauseOwners.paused;send()}
 else if(x.type==='human-recover'){if(interactionProtocol!==2||x.clientSession!==humanBridge.clientSession||x.epoch!==humanBridge.epoch)return;pauseOwners.releaseAll();paused=pauseOwners.paused;send()}
 else if(x.type==='rewind'){cancelThink();clearTimeout(timer);if(theatre?.cues){const i=Math.max(0,Number(x.index)||0);theatre.solved=new Set([...theatre.solved].filter(a=>a<i));theatre.demoAt=null}/* 5 Dec: a Guided rewind forgets credit from that point on */shuffleTap.reset();coinTap.reset();const index=Math.max(0,Math.min(Number(x.index)||0,replayHistory.length)),saved=replayHistory.slice(),decks=duel.decks;if(windBots.some(Boolean))await armWindBots(decks,matchInfo.seed,matchInfo.first);duel.start(decks,{seed:matchInfo.seed,first:matchInfo.first,deckOrders:matchInfo.deckOrders||null});pilots=withWindBots(createPilots({seed:matchInfo.seed,doctrine:matchInfo.doctrine,nodeBudget:preset==='instant'?40:400}));for(const r of saved.slice(0,index)){if(duel.finished)break;duel.respond(r)}{const c=concession;concession=null;if(c&&index>=c.afterResponses&&duel.responseHistory.length===c.afterResponses&&applyConcede(duel,c.seat))concession=c}/* r48: a rewind to before the concession clears it; a rewind to the end keeps the conceded result */shuffleTap.arm();coinTap.arm();replayHistory=saved;thoughts=thoughts.filter(t=>t.revision<=duel.revision);plan=null;paused=true;disabled=false;director.reset();deliveredSeq=duel.eventSeq;presentationUntil=0;presentationPending=false;resetHumanTransport();postMessage({type:'rewound',index});send()}
 else if(x.type==='pause'){if(interactionProtocol===2){pauseOwners.manual(x.value);paused=pauseOwners.paused}else paused=x.value===undefined?!paused:!!x.value;send()}
 else if(x.type==='guided-answer'||x.type==='guided-show'){/* 5 Dec: Guided lesson. Every check must hold or nothing is sent. */
  const c=guidedCue(),m=duel?.prompt,at=duel?.responseHistory.length;let why=null,opt=null;
  if(!theatre?.cues||theatre.id!==x.id)why='no-lesson';else if(!c||x.at!==at||!m)why='stale';else if(m.seat!==theatre.seat||typeName(m.type)!==c.kind)why='mismatch';
  else{opt=duel.choices(m).find(o=>o.label===c.label);if(!opt||keyOf(opt.response)!==keyOf(theatre.responses[at]))why='mismatch';else if(x.type==='guided-answer'&&x.label!==c.label)why='not-the-answer'}
  if(why){if(theatre?.cues)theatre.reject={at:x.at,reason:why,n:(theatre.reject?.n||0)+1};send();return}
  clearTimeout(timer);cancelThink();plan=null;const before=duel.retries;
  if(x.type==='guided-answer'){theatre.solved.add(at);if(theatre.demoAt!=null&&theatre.demoAt<=at)theatre.demoAt=null}else theatre.demoAt=at;
  duel.respond(opt.response);replayHistory=duel.responseHistory.slice();
  if(duel.retries>before){theatre.solved.delete(at);paused=true;theatre.reject={at,reason:'rejected',n:(theatre.reject?.n||0)+1};send();return}
  pauseOwners.manual(false);paused=pauseOwners.paused;send()}
 else if(x.type==='step'){clearTimeout(timer);paused=true;resetHumanTransport();step()}
 else if(x.type==='concede'){/* r47: Play mode only. The human seat concedes: the duel ends at once and the other seat wins. No engine call; recorded and announced like any other win (reason 16 = conceded). r48: the concession is kept as a terminal record for the exported replay. */if(duel&&!duel.finished&&mode==='play'&&(view===0||view===1)){cancelThink();clearTimeout(timer);resetHumanTransport();if(applyConcede(duel,view))concession=concedeRecord(view,duel.responseHistory.length);send()}}
   else if(x.type==='control'){clearTimeout(timer);view=x.seat;mode='play';paused=false;resetHumanTransport();send()}
 else if(x.type==='study'){study=x.value;send()}
 else if(x.type==='speed'){delay=x.value;send()}
 else if(x.type==='cinematics'){preset=x.preset||'learning';rehold();tapToContinue=!!x.tapToContinue;chainFlow=x.chainFlow!==false;chainView=x.chainView;pilots.forEach(p=>p.budget=p.nodeBudget=preset==='instant'?40:400);cinematics=x.value;skipCutins=!!x.skipCutins;motion=!!x.motion;pace=x.pace||1;effectPace=x.effectPace||'readable';schedule()}
 else if(x.type==='learn'){learnHold=x.value;send()}
 else if(x.type==='skip-scene'||x.type==='presentation-done'){if(x.eventId>=deliveredSeq){presentationUntil=0;presentationPending=false;presentationDoneAt=Date.now();if(thinking?.fallback&&paceKind()!=='instant'){const due=thinkDeadline(thinking.started);if(due<thinking.deadlineAt){thinking.deadlineAt=due;if(deadlineBox&&Atomics.load(deadlineBox,0)===thinking.id)Atomics.store(deadlineBox,1,due-deadlineBase);clearTimeout(thinkTimeout);thinkTimeout=setTimeout(thinking.fallback,Math.max(0,due-Date.now()))}}schedule()}}
 else if(x.type==='export-replay'){postMessage({type:'export-replay',replay:{version:'2.2.0-rc',decks:duel.decks,seed:matchInfo.seed,first:matchInfo.first,aiMode:matchInfo.aiMode,build:BUILD,pilots:matchInfo.styles/* r37: 'optimal' (our AI) or 'windbot' per seat; information only */,responses:duel.responseHistory,...(concession&&duel.finished&&duel.winReason===16?{concede:concession}:{})/* r48: terminal concession (seat + response boundary); not an engine response */}})}
 else if(x.type==='import-replay'){cancelThink();shuffleTap.reset();coinTap.reset();searchRoots=[1,1];duelSerial++;clearTimeout(timer);disarmWindBots();pilotKinds=['ai','ai'];/* r37: a saved replay steps through its recorded choices; our AI takes over if it continues */const r=x.replay;if(r.version!=='2.2.0-rc'||!Array.isArray(r.responses)||r.responses.length>10000)throw Error('Unsupported replay file');if(r.aiMode!==undefined&&r.aiMode!=='classic'&&r.aiMode!=='enhanced')throw Error('Unsupported replay AI mode');(theatre=null,duel.start(r.decks,{seed:r.seed,first:r.first}));for(const response of r.responses){if(duel.finished)break;duel.respond(response);if(duel.retries)throw Error('Replay response was rejected')}concession=restoreConcede(duel,r.concede,r.responses.length);/* r48 */shuffleTap.arm();coinTap.arm();replayHistory=duel.responseHistory.slice();aiMode=aiModeOf(r.aiMode);setAiMode(aiMode);/* RELAY-119: explicit aiMode honoured; missing = Classic (pre-selector replays) */matchInfo={...matchInfo,deckOrders:null,seed:r.seed,first:r.first,aiMode};pilots=createPilots({seed:r.seed,nodeBudget:preset==='instant'?40:400});plan=null;paused=true;resetHumanTransport();director.reset();deliveredSeq=0;presentationUntil=0;presentationPending=false;send()}
 else if(x.type==='export'){const extra=mode==='watch'?'\n\nINDEPENDENT PROCEDURAL PILOT CHOICES\n'+thoughts.map(t=>'Turn '+t.turn+' · '+duel.decks[t.seat].name+' · '+t.title+'\n'+t.rule+': '+t.reason+(t.doctrine?'\nDOCTRINE: '+t.doctrine.title+' · '+t.doctrine.status:'')).join('\n\n'):'';postMessage(aliasExport({type:'export',text:'GAME SEED '+matchInfo?.seed+' · FIRST SEAT '+matchInfo?.first+' · VARIATION '+matchInfo?.variation+' · PILOT '+matchInfo?.strategy+' · DOCTRINE '+(matchInfo?.doctrine?'ON':'OFF')+'\n'+pilots.map(p=>p.name+': '+p.info().label+' · seed '+p.seed).join('\n')+'\n\n'+(duel?.log.map(e=>e.text).join('\n')||'')+extra},aliasText))}
 else if(x.type==='stop'){cancelThink();disarmWindBots();shuffleTap.disarm();coinTap.disarm();generation++;clearTimeout(timer);presentationUntil=0;presentationPending=false;duel?.stop();resetHumanTransport();postMessage({type:'stopped'})}
 }catch(e){disabled=true;paused=true;shuffleTap.disarm();coinTap.disarm();postMessage({type:'error',message:e.message});resetHumanTransport();if(duel?.handle)send()}};
