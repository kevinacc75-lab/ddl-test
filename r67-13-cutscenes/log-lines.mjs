// r67.13 (Claude, 10 Dec 2026): plain, complete duel-log lines (Seto B-F4 / B-F6, dot RELAY-530).
// 1. DeckMoveLog: the duel log left out every card that left or entered the Deck (a search, a Fusion material sent from the
//    Deck, a card shuffled back). duel.mjs is not touched: this wraps handleMessage on the ONE on-screen duel, the same way
//    shuffle-tap.mjs and coin-tap.mjs do (original first, same receiver, result and errors passed through, fails open).
//    Only public facts are written: a card is named when its source or destination is public (public-identity.mjs), or when
//    the engine itself shows it (CONFIRM_CARDS after a search). Otherwise the line says "A card". Ordinary draws keep
//    their own "draws 1 card" line and never reach this code (they are not MOVE messages).
// 2. sideLabels / plainSides: what the player reads instead of "(Deck A)" and "(Deck B)". The stored log keeps the letters.
// 3. forView: a card that moved face-down or privately is "A card" in the stored log. On screen the line also says whose card
//    it was, and the player who could see it (their own Set card, their own unshown search) reads its name. The name is kept
//    here, beside the log: the stored log, the saved replay and the AI never hold it.
import {publicMove} from './public-identity.mjs';
const PLACE={2:'Hand',4:'Monster zone',8:'Spell / Trap zone',16:'Graveyard',32:'Banished',64:'Extra Deck'};
export class DeckMoveLog{
 constructor(M){for(const k of ['MOVE','CONFIRM_CARDS','SHUFFLE_HAND','SHUFFLE_DECK','HINT','CARD_HINT'])if(!Number.isInteger(M?.[k]))throw Error('DeckMoveLog needs the engine message type '+k);this.M=M;this.duel=null;this.log=null;this.waiting=[];this.hidden=new WeakMap()}
 install(duel){
  if(this.duel===duel)return true;if(this.duel)throw Error('DeckMoveLog is bound to one duel object');
  const original=duel.handleMessage,tap=this;if(typeof original!=='function')throw Error('Duel has no handleMessage');
  duel.handleMessage=function(m){tap.before(this,m);const result=original.call(this,m);tap.after(this,m);return result};
  this.duel=duel;return true;
 }
 line(d,code,seat,from,to,named,knower=null){d.record((named?d.name(code)+' (Deck '+(seat===0?'A':'B')+')':'A card (Deck '+(seat===0?'A':'B')+')')+' · '+from+' → '+to,'move');if(!named)this.hidden.set(d.log.at(-1),{seat:knower,name:d.name(code),side:seat,down:false})}
 flush(d){const w=this.waiting;this.waiting=[];if(this.log!==d.log)return;for(const c of w)this.line(d,c.code,c.seat,'Deck','Hand',false,d.fromEngine(c.controller))}
 // A search is followed by the engine showing the card; anything else first means it was not shown.
 before(d,m){try{if(this.log!==d.log){this.waiting=[];this.log=d.log}this.last=d.log.at(-1);const M=this.M;if(this.waiting.length&&![M.MOVE,M.CONFIRM_CARDS,M.SHUFFLE_HAND,M.SHUFFLE_DECK,M.HINT,M.CARD_HINT].includes(m?.type))this.flush(d)}catch{this.waiting=[]}}
 after(d,m){try{const M=this.M;
  if(m.type===M.MOVE){const a=m.from,b=m.to;if(!m.card||!a?.location||!b?.location||a.location===b.location)return;
   if(a.location===1){const seat=d.fromEngine(a.controller);if(b.location===2){this.waiting.push({code:m.card,seat,controller:b.controller});return}/* Set from the Deck: the player who Set it knows it; a card banished face-down from the Deck is named to nobody */if(PLACE[b.location])this.line(d,m.card,seat,'Deck',PLACE[b.location],publicMove(a,b),[4,8].includes(b.location)?d.fromEngine(b.controller):null)}
   else if(b.location===1&&PLACE[a.location])this.line(d,m.card,d.fromEngine(b.controller),PLACE[a.location],'Deck',publicMove(a,b),[2,4,8].includes(a.location)?d.fromEngine(a.controller):null);
   else if(!publicMove(a,b)){const e=d.log.at(-1);if(e&&e!==this.last&&e.kind==='move'&&e.text.startsWith('A card · ')){const side=d.fromEngine(a.controller);this.hidden.set(e,{seat:[2,4,8].includes(a.location)?side:null,name:d.name(m.card),side,down:[4,8].includes(b.location)&&!((b.position||0)&5)})}}return}
  if(m.type===M.CONFIRM_CARDS)for(const c of m.cards||[]){if(c.location!==2)continue;const i=this.waiting.findIndex(w=>w.code===c.code&&w.controller===c.controller);if(i>=0){const [w]=this.waiting.splice(i,1);this.line(d,w.code,w.seat,'Deck','Hand',true)}}
 }catch{this.waiting=[]}}
 // lines: the log slice for the screen. seat: the reader's own seat (Play, Theatre, Guided) or null (nobody's private cards).
 forView(lines,seat=null){try{return lines.map(e=>{const h=this.hidden.get(e);if(!h)return e;const at=e.text.indexOf(' · ');if(at<0)return e;
  const who=seat!==null&&h.seat===seat?h.name:'A card';return {...e,text:who+' (Deck '+(h.side===0?'A':'B')+')'+e.text.slice(at)+(h.down?', Set face-down':'')}})}catch{return lines}}
}
// "Kevy's Branded Deck" -> "Kevy's Branded", "Toons (2026)" -> "Toons 2026": short enough for a log line.
export const shortDeck=name=>String(name||'').replace(/[()]/g,'').replace(/\s+Deck$/i,'').trim();
// own: the seat the reader is playing or learning from (Play, Theatre, Guided), or null (AI vs AI, control both seats).
export function sideLabels(decks,own=null){
 const names=[0,1].map(i=>shortDeck(decks?.[i]?.name));
 if(own===0||own===1){const other=names[1-own]&&names[0]!==names[1]?names[1-own]:'opponent';return own===0?['you',other]:[other,'you']}
 return names[0]&&names[1]&&names[0]!==names[1]?names:['Deck A','Deck B'];
}
export const plainSides=(text,labels)=>String(text??'').replace(/ \(Deck ([AB])\)/g,(_,s)=>' ('+labels[s==='A'?0:1]+')');
