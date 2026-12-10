// Authored by ChatGPT - pending Seto/team fact check. Renderer only.
// CHAINING and face-up SUMMONED events name public actions; never use raw hand or Deck entries.
const TONES={activate:['◈','Activated','activation'],respond:['↳','Response','response'],resolve:['…','Resolving','activation'],resolved:['✓','Resolved','result'],negate:['⊘','Negated','negation'],summon:['✦','Summoned','result']};
const positive=n=>Number.isSafeInteger(n)&&n>0;
function fieldSlot(p){
 const {controller,location,sequence}=p||{};
 return [0,1].includes(controller)&&[4,8].includes(location)&&Number.isInteger(sequence)&&sequence>=0&&sequence<=(location===4?6:7)?{controller,location,sequence,key:`${controller}:${location}:${sequence}`}:null;
}
function faceUp(snapshot,point){
 const slot=fieldSlot(point),card=slot&&snapshot?.players?.[slot.controller]?.zones?.[slot.location]?.[slot.sequence];
 return card&&!card.hidden&&(card.position&5)!==0&&positive(card.code)?{...slot,code:card.code}:null;
}
function cardName(db,code){return positive(code)&&typeof db?.[code]?.name==='string'?db[code].name.trim():''}
function makeCue(kind,chain,source,affected){
 const [icon,label,tone]=TONES[kind];
 return {kind,icon,label,tone,chain,source,affected};
}
export function cueText(cue){
 if(!cue)return '';
 return [cue.label,cue.chain?'CL '+cue.chain:null,cue.source?.name,cue.affected?.name?'Affects '+cue.affected.name:null].filter(Boolean).join(' · ');
}
export class LearningDuelTimeline {
 constructor(){this.reset()}
 reset(){this.pending=[];this.links=new Map();this.moves=new Map();this.lastSeq=0;this.stateSeq=-1;this.active=null;this.last=null;this.chainNegation=null;this.snapshot=null;this.context=null;this.db=null}
 accept(x,db){
  const {clientSession,epoch,stateSeq}=x?.human||{},route=x?.theatre?.id;
  if(!route||typeof clientSession!=='string'||!clientSession||!Number.isSafeInteger(epoch)||!positive(stateSeq)){
   this.reset();return false
  }
  const key=JSON.stringify([clientSession,epoch,route]);
  if(this.context&&clientSession===this.session&&(epoch<this.epoch||stateSeq<=this.stateSeq))return false;
  if(this.context!==key){this.reset();this.context=key;this.session=clientSession;this.epoch=epoch;}
  if(stateSeq<=this.stateSeq)return false;
  this.stateSeq=stateSeq;this.snapshot=x.state;this.db=db;
  for(const e of x.events||[]){
   if(!positive(e?.id)||e.id<=this.lastSeq)continue;
   this.lastSeq=e.id;
   // Prevent a mark on a card that left or entered that slot after the action, even if it shares a name.
   if(e.type==='move'||e.type==='position')for(const p of [e.from,e.to,e.card,e]){const k=fieldSlot(p)?.key;if(k)this.moves.set(k,e.id);}
   this.pending.push(e)
  }
  return true
 }
 advance(lead=Infinity){
  while(this.pending.length&&this.pending[0].id<=lead)this.event(this.pending.shift())
 }
 anchor(point,code,eventId){
  const s=faceUp(this.snapshot,point);
  return s&&s.code===code&&(this.moves.get(s.key)||0)<=eventId?{...s,eventId}:null
 }
 linkSource(e){
  // A native activation is public even when it came from the hand or Graveyard.
  // It gets a text label, not a field outline, unless we can verify a current face-up field slot.
  const name=e.private===true?'':cardName(this.db,e.code);
  return name?{name,anchor:this.anchor(e.source,e.code,e.id)}:null
 }
 event(e){
  const link=positive(e.chain)?e.chain:null;
  if(e.type==='activate'&&link){
   const source=this.linkSource(e);
   this.links.set(link,{source,affected:null,negated:false,solving:false});
   this.active=makeCue(link>1?'respond':'activate',link,source,null);
  }else if(e.type==='target'&&link&&this.links.has(link)&&e.private!==true&&e.cards?.length===1){
   // Only an explicitly linked target may be labelled. This build usually omits the link:
   // never guess which effect owns a target or attach the name of a face-down card.
   const shown=e.cards[0],s=!(shown.position&5)?null:faceUp(this.snapshot,shown);
   const name=s&&cardName(this.db,s.code),anchor=s&&this.anchor(s,s.code,e.id);
   if(!name||!anchor)return;
   const entry=this.links.get(link);
   entry.affected={name,anchor};
   if(this.active?.chain===link)this.active={...this.active,affected:entry.affected}
  }else if(e.type==='resolve'&&link){
   const entry=this.links.get(link)||{source:this.linkSource(e),affected:null,negated:false};
   entry.solving=true;this.links.set(link,entry);
   if(!entry.negated)this.active=makeCue('resolve',link,entry.source,entry.affected)
  }else if(e.type==='negate'&&link){
   const entry=this.links.get(link)||{source:null,affected:null,solving:false};
   entry.negated=true;this.links.set(link,entry);
   // The event identifies the affected link, not the card that caused the negation.
   const cue=makeCue('negate',link,null,entry.source);
   this.last=this.chainNegation=this.active=cue
  }else if(e.type==='resolutionReady'&&link){
   const entry=this.links.get(link);
   if(!entry||!entry.solving||entry.negated)return;
   if(!this.chainNegation)this.last=makeCue('resolved',link,entry.source,entry.affected);
   if(this.active?.chain===link)this.active=null
  }else if(e.type==='chainEnd'){
   this.links.clear();this.chainNegation=null;this.active=null
  }else if(e.type==='summon'&&e.private!==true){
   const name=cardName(this.db,e.code);
   if(!name)return;
   const source={name,anchor:this.anchor({controller:e.player,location:4,sequence:e.sequence},e.code,e.id)};
   if(!this.chainNegation)this.last=makeCue('summon',null,source,null)
  }
 }
 currentAnchor(card){
  if(!card?.anchor)return null;
  const a=card.anchor;
  return this.anchor(a,a.code,a.eventId)
 }
}

export function installLearningDuelCues(getDb){
 const timeline=new LearningDuelTimeline();
 const styles=document.createElement('link');
 styles.rel='stylesheet';styles.href='./learning-duel-cues.css';document.head.append(styles);
 const rail=document.createElement('div');
 rail.className='ddl-learning-cues';rail.hidden=true;
 // The lesson and Theatre already announce their captions. Do not add another live region.
 rail.setAttribute('aria-label','Duel action and last result');
 const row=()=>{const n=document.createElement('p');n.hidden=true;for(const k of ['icon','label','detail']){const el=document.createElement('span');el.className='ddl-cue-'+k;if(k==='icon')el.setAttribute('aria-hidden','true');if(n.childNodes.length)n.append(' ');n.append(el)}rail.append(n);return n};
 const now=row(),last=row();let host=null,marked=[];
 const compact=window.matchMedia('(max-width:900px) and (orientation:portrait)');
 function place(){
  if(!host||rail.hidden)return;
  // The portrait Theatre bar already covers parts of its opponent header; never make it taller.
  // Use its existing Next line at paused boundaries, retaining the title and teaching caption.
  // Otherwise the native chain display and verified field marks do the work on compact screens.
  if(host.id==='theatre-bar'&&compact.matches){
   // 10 Dec (dot RELAY-562 row 4): phones have their own line for this, so who responded stays readable while the Chain plays.
   const slot=phone.matches&&host.querySelector('.tb-live')||host.querySelector('.tb-next:not([hidden])');
   if(slot&&rail.parentElement!==slot)slot.append(rail);else if(!slot)rail.remove();
   return
  }
  const anchor=host.querySelector(host.id==='guided-panel'?'.gd-head':'.tb-text');
  if(rail.parentElement===(anchor?.parentElement||host))return;
  if(anchor)anchor.after(rail);else host.prepend(rail)
 }
 const phone=window.matchMedia('(max-width:600px) and (orientation:portrait)');
 compact.addEventListener?.('change',place);phone.addEventListener?.('change',place);
 const observer=new MutationObserver(place);
 function clearMarks(){for(const n of marked)n.removeAttribute('data-ddl-cue-mark');marked=[]}
 function show(n,cue,previous=false){
  if(n.hidden===!!cue)n.hidden=!cue;if(!cue)return;
  if(n.dataset.tone!==cue.tone)n.dataset.tone=cue.tone;
  const subject=cue.source?.name,affected=cue.affected?.name;
  const copy=[cue.icon,previous?'Last: '+cue.label:cue.label,[cue.chain?'CL '+cue.chain:null,subject,affected?(cue.kind==='negate'?affected:'Affects '+affected):null].filter(Boolean).join(' · ')];
  for(let i=0;i<copy.length;i++)if(n.children[i].textContent!==copy[i])n.children[i].textContent=copy[i]
 }
 function draw(){
  clearMarks();const c=timeline.active,r=timeline.last,dup=c===r;
  show(now,c);show(last,dup?null:r,true);const hidden=!c&&!r;if(rail.hidden!==hidden)rail.hidden=hidden;if(hidden)return;place();
  // Persist the outcome as text, but never pin past card roles to an idle board.
  for(const [role,card] of [['source',c?.source],['affected',c?.affected]]){
   const a=timeline.currentAnchor(card);if(!a)continue;
   const n=document.querySelector(`#duel [data-slot="${a.key}"][data-card="${a.code}"]:not([data-card-type=hidden])`);
   if(!n||n.hasAttribute('data-ddl-cue-mark'))continue;
   n.setAttribute('data-ddl-cue-mark',role);marked.push(n)
  }
 }
 function reset(){observer.disconnect();host=null;timeline.reset();rail.hidden=true;rail.remove();clearMarks()}
 function state(x){
  const next=x?.theatre&&document.getElementById(x.theatre.guided?'guided-panel':'theatre-bar');
  if(!next){if(host)reset();return}
  if(!timeline.accept(x,getDb()))return;
  if(host!==next){observer.disconnect();rail.remove();host=next;observer.observe(host,{childList:true,attributes:true,attributeFilter:['data-mode']})}
  draw()
 }
 document.addEventListener('duel-presentation-event',e=>{
  const id=e.detail?.id;
  if(!host||!positive(id)||!timeline.pending.some(p=>p.id===id&&p.type===e.detail.type))return;
  timeline.advance(id);draw()
 });
 document.addEventListener('ddl-fx-busy',e=>{
  if(!host||e.detail)return;
  timeline.advance();draw()
 });
 return {state,reset}
}
