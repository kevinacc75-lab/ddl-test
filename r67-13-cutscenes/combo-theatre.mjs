// M2 Combo Theatre groundwork (Claude, 2 Dec 2026 21:15). Plays a recorded combo route on the real rules engine (duel.mjs,
// unchanged) from a stacked opening hand, and records the field after every captioned step so the Theatre can show it step
// by step with pause / back / replay. Works in the browser and in Node (no DOM here).
//
// A route: {id, deck, first, hand:[card names], steps:[{caption, picks:[pick...]}]}
// A pick is used at the next of OUR prompts it fits:
//   {act:/regex/}          an action / chain / option / place / position whose label matches (duel.choices() labels)
//   {yes:true|false}       an effect Yes / No question
//   {cards:['Name',...]}   card choice (SELECT_CARD / TRIBUTE / UNSELECT_CARD / SUM): pick these, in order, by name
//   {card:'Name', from:16} optional zone filter on a card pick (location number)
//   {cards:[...], last:true}  same, but take the LAST matching copy (e.g. the Albaz that a chained effect did not target)
//   {pos:'Name'}           the battle-position prompt for that card (face-up Attack when allowed); marks where a summon lands
//   {settle:true}          answer only defaults until the chain open now has fully resolved (ends a step on a chain)
//   {idle:true}            wait (answering only defaults) until it is our open game state again; nothing is chosen
// Prompts no pick fits are answered by a small default: pass a chain window, first free zone, Attack position, finish a
// selection that can finish. Anything else stops the route with a clear error, so a route can never silently drift.
//   {opp:true, ...}        (3 Dec 09:xx) any pick above with opp:true is used at the OPPONENT's next prompt it fits instead,
//                          so a route can script their play (e.g. Normal Summon a monster for Albaz to eat). While an opp
//                          pick is waiting, our own prompts get defaults only, and the reverse.
// Unscripted, the opponent passes every window (the Theatre shows OUR line uninterrupted). route.oppHand stacks its hand.
import {Duel,M,R} from './duel.mjs';
import {sumSelections} from './pilot.mjs';

const ZONES={2:'hand',4:'monsters',8:'spells',16:'grave',32:'banished',64:'extra'};
export function fieldSnapshot(d,seat=0){const name=c=>c?d.name(c.code):null;const out={turn:d.turn,phase:d.phase,lp:[...d.lp]};
 for(const [loc,key] of Object.entries(ZONES))out[key]=d.zone(seat,Number(loc)).map(c=>c?(c.position&10&&Number(loc)!==2?'(set) ':'')+name(c):null);
 out.monsters=d.zone(seat,4).map(c=>c?{name:name(c),materials:(c.overlayCards||[]).length,position:c.position}:null);
 out.deckCount=d.zone(seat,1).length;return out}

// Deck order with the chosen hand on top (the engine draws from the END of the order list; see probe 2 Dec).
export function stackedOrder(deck,handNames,db,seed=1){const main=[...deck.main],top=[];
 for(const n of handNames){const i=main.findIndex(c=>db[c]?.name===n);if(i<0)throw Error('Route hand card not in deck: '+n);top.push(main.splice(i,1)[0])}
 let s=seed>>>0||1;const rnd=()=>((s=(s*1103515245+12345)>>>0)/4294967296);for(let i=main.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[main[i],main[j]]=[main[j],main[i]]}
 return [...main,...top.reverse()]}

function cardList(m){if(m.type===M.SELECT_UNSELECT_CARD)return m.select_cards;if(m.type===M.SELECT_SUM)return [...(m.selects_must||[]),...m.selects];return m.selects||[]}
function matchCards(d,m,pick){const list=cardList(m),want=pick.cards||(pick.card?[pick.card]:[]),used=new Set(),idx=[];
 const find=pick.last?(f=>list.findLastIndex(f)):(f=>list.findIndex(f));
 for(const n of want){const i=find((c,j)=>!used.has(j)&&d.name(c.code)===n&&(pick.from==null||c.location===pick.from));if(i<0)return null;used.add(i);idx.push(i)}return idx}

// Try to answer prompt m with pick; returns a response or null if the pick doesn't fit this prompt.
function fit(d,m,pick){
 if(pick.yes!==undefined&&(m.type===M.SELECT_EFFECTYN||m.type===M.SELECT_YESNO))return {type:m.type===M.SELECT_EFFECTYN?R.SELECT_EFFECTYN:R.SELECT_YESNO,yes:pick.yes};
 if(pick.act&&m.type===M.SELECT_EFFECTYN&&pick.act.test('Activate · '+d.name(m.code)))return {type:R.SELECT_EFFECTYN,yes:true};
 if(pick.pos&&m.type===M.SELECT_POSITION)return d.name(m.code)===pick.pos?d.choices(m)[0]?.response:null;
 if(pick.act){const o=d.choices(m).find(o=>pick.act.test(o.label));return o?o.response:null}
 if(pick.cards||pick.card){const idx=matchCards(d,m,pick);if(!idx)return null;
  if(m.type===M.SELECT_CARD||m.type===M.SELECT_TRIBUTE)return {type:m.type===M.SELECT_TRIBUTE?R.SELECT_TRIBUTE:R.SELECT_CARD,indicies:idx};
  if(m.type===M.SELECT_SUM){const k=m.selects_must?.length||0,want=new Set(idx),ok=sumSelections(m).find(s=>s.filter(j=>j>=k).length===want.size&&s.every(j=>j<k||want.has(j)));return ok?{type:R.SELECT_SUM,indicies:ok}:null}
  if(m.type===M.SELECT_UNSELECT_CARD)return {type:R.SELECT_UNSELECT_CARD,index:idx[0],_partial:idx.length>1}}
 return null}

function fallback(d,m,mine){
 if(m.type===M.SELECT_CHAIN&&!m.forced)return {type:R.SELECT_CHAIN,index:null};
 if(m.type===M.SELECT_CHAIN&&m.forced&&m.selects.length===1)return {type:R.SELECT_CHAIN,index:0};
 if(m.type===M.SELECT_PLACE||m.type===M.SELECT_DISFIELD){const c=d.choices(m);return c[0]?.response}
 if(m.type===M.SELECT_POSITION)return d.choices(m)[0]?.response;
 if(m.type===M.SORT_CHAIN||m.type===M.SORT_CARD)return d.choices(m)[0]?.response;
 if(m.type===M.SELECT_UNSELECT_CARD&&m.can_finish)return {type:R.SELECT_UNSELECT_CARD,index:null};
 if(!mine){/* opponent: never interrupts */if(m.type===M.SELECT_EFFECTYN||m.type===M.SELECT_YESNO)return {type:m.type===M.SELECT_EFFECTYN?R.SELECT_EFFECTYN:R.SELECT_YESNO,yes:false};
  if((m.type===M.SELECT_CARD||m.type===M.SELECT_TRIBUTE)&&m.selects?.length)return {type:m.type===M.SELECT_TRIBUTE?R.SELECT_TRIBUTE:R.SELECT_CARD,indicies:[...Array(Math.max(1,m.min||1)).keys()]};/* e.g. hand-size discard */
  const c=d.choices(m);if(c.length)return c.at(-1).response}
 return null}

function describe(d,m){const t=Object.keys(M).find(k=>M[k]===m.type);const c=d.choices(m).map(o=>o.label);const cards=cardList(m).map(x=>d.name(x.code)+'@'+x.location);
 return t+(d.hint?' hint '+d.hint:'')+(m.code?' ['+d.name(m.code)+']':'')+(c.length?' choices: '+c.join(' | '):'')+(cards.length?' cards: '+cards.join(', '):'')}

// 4 Dec (Kevy/dot RELAY-479-482): a route may side cards in for its own playthrough: side:{in:[Side names],out:[Main names]}.
// Returns a copy of the deck; the saved deck list (decks.json / the player's deck) is never changed.
export function sidedDeck(deck,side,db){if(!side)return deck;const d=structuredClone(deck);const ins=side.in||[],outs=side.out||[];if(ins.length!==outs.length)throw Error('Route side swap: in and out must be the same size');
 for(const n of outs){const i=d.main.findIndex(c=>db[c]?.name===n);if(i<0)throw Error('Route side swap: '+n+' is not in the Main Deck');d.main.splice(i,1)}
 for(const n of ins){const i=(d.side||[]).findIndex(c=>db[c]?.name===n);if(i<0)throw Error('Route side swap: '+n+' is not in the Side Deck');d.main.push(d.side.splice(i,1)[0])}
 return d}
export function expectMisses(expect,field){const out=[];if(!expect)return out;const names=v=>(v||[]).filter(Boolean).map(x=>typeof x==='string'?x.replace(/^\(set\) /,''):x.name);
 for(const [zone,want] of Object.entries(expect)){const have=names(field[zone]);for(const n of want){const i=have.indexOf(n);if(i<0)out.push(zone+' lacks '+n);else have.splice(i,1)}}return out}
// Run a route. Returns {ok, frames:[{step, caption, field, log}], error}. frames[0] is the opening (step -1).
export async function playRoute(route,{db,scripts,decks,deck=null,opp=null,duel=null,opponent='sky',seed=1,maxPrompts=400}={}){
 deck??=decks.find(x=>x.id===route.deck);opp??=decks.find(x=>x.id===(route.opponent||opponent));if(!deck||!opp)throw Error('Route deck missing');deck=sidedDeck(deck,route.side,db);
 const seat=route.first===false?1:0,first=0;/* engine seat 0 always goes first; the route's deck sits in the seat that matches */
 const decksBySeat=seat===0?[deck,opp]:[opp,deck];
 const orders=[null,null];orders[seat]={main:stackedOrder(deck,route.hand,db,seed),extra:[...deck.extra]};orders[1-seat]={main:stackedOrder(opp,route.oppHand||[],db,seed+7),extra:[...opp.extra]};
 const d=duel||await Duel.create(db,scripts);d.start(decksBySeat,{seed,first,deckOrders:orders});
 const frames=[{step:-1,at:0,caption:'Opening hand',field:fieldSnapshot(d,seat),log:[]}];let logAt=d.log.length,n=0;
 const flat=[];route.steps.forEach((s,i)=>{for(const p of s.picks)flat.push({...p,step:i});if(!s.picks.length)flat.push({step:i,none:true})});
 let k=0,lastStep=-1,partial=null;
 const close=upTo=>{for(let s=lastStep+1;s<=upTo;s++){frames.push({step:s,at:d.responseHistory.length,caption:route.steps[s].caption,field:fieldSnapshot(d,seat),log:d.log.slice(logAt).map(x=>x.text)});logAt=d.log.length}lastStep=Math.max(lastStep,upTo)};
 try{
  while(d.prompt&&!d.finished&&n++<maxPrompts){
   while(flat[k]?.none){close(flat[k].step);k++}
   if(k>=flat.length&&!route.untilTurnEnd){break}
   const m=d.prompt,mine=m.seat===seat;let resp=null;
   if(flat[k]?.settle&&flat[k].armed&&!d.chain.length){if(flat[k].step>lastStep+1)close(flat[k].step-1);k++;continue}
   if(flat[k]?.settle)flat[k].armed=true;/* settle: answer defaults until the chain that is open now has fully resolved */
   if(mine&&flat[k]?.idle&&m.type===M.SELECT_IDLECMD){if(flat[k].step>lastStep+1)close(flat[k].step-1);k++;continue}
   const side=k<flat.length&&!flat[k].settle&&!flat[k].idle&&mine===!flat[k].opp;
   if(side){/* a step closes only when the next step's first pick is about to be used, so the zone / position / chain-window prompts that finish a step stay inside it */
    if(partial){resp=partial.next()}else{resp=fit(d,m,flat[k]);if(resp?._partial){const idx=matchCards(d,m,flat[k]);let j=1;const names=idx.map(i=>m.select_cards[i].code);delete resp._partial;
      partial={next:()=>{const cur=d.prompt;const want=names[j++];const i=cur.select_cards.findIndex(c=>c.code===want);if(j>=names.length)partial=null;return i<0?null:{type:R.SELECT_UNSELECT_CARD,index:i}}};resp.__keepPick=true}}
    if(resp){if(flat[k].step>lastStep+1)close(flat[k].step-1);if(!resp.__keepPick&&!partial)k++;delete resp.__keepPick}}
   if(!resp)resp=fallback(d,m,mine);
   if(!resp)throw Error('Step '+((flat[k]?.step??lastStep)+1)+': no pick fits '+describe(d,m));
   d.respond(resp);
   if(k>=flat.length||flat[k].step>lastStep+1){/* finished a step's picks */}
  }
  close(route.steps.length-1);
  const miss=expectMisses(route.expect,frames.at(-1).field);if(miss.length)throw Error('Route ended but the board is not as expected: '+miss.join('; '));
  return {ok:true,frames,duel:d,responses:d.responseHistory.slice(),deckOrders:orders,decks:decksBySeat,first,seed,seat}
 }catch(error){frames.push({step:'error',caption:String(error.message),field:fieldSnapshot(d,seat),log:d.log.slice(logAt).map(x=>x.text)});return {ok:false,error:error.message,frames,duel:d}}}
