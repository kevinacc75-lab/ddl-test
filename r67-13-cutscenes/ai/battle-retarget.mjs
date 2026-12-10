// r67.7 battle-retarget adapter v2 (BR-MID-BATTLE-01/02, ChatGPT RELAY-246 contract; RELAY-254/257 review of v1).
// Self-checked by Claude, pending ChatGPT review and the Seto team.
//
// Problem (RELAY-255): after a battle replay ("continue this attack?" answered Yes) the engine asks for a new attack target, but
// the tactical target rule looked up its attacker by d.lastCard. After a replay that is the card whose effect caused it (the
// opponent's Maiden of White in 11001/11002), so every target scored 0 and the fallback threat ranking sent the attacker into the
// strongest defender.
//
// v2 (ChatGPT R1-R3):
//  1. Typed provenance. The pilot ARMS a single-use token only when it answers SELECT_YESNO description 30 ("continue this
//     attack?") with Yes, and only if the public attack declaration proves the current attacker at that moment. The token binds
//     the engine handle (restart/rewind = new handle), the accepted-response count, the attack event id, the attacker's app seat,
//     Monster Zone slot and code, and the turn.
//  2. Acceptance. The token is honoured only on the prompt whose accepted-response history is exactly one longer and whose last
//     accepted response is that Yes. A refused/retried answer, an unrelated next prompt, or anything accepted in between makes it
//     unusable. No cached target or index is ever reused.
//  3. The current prompt is re-validated before any scoring: SELECT_CARD, min = max = 1, every candidate a current opposing
//     Monster Zone card that joins the public board, battle phase of the same turn, no new attack declared, no event touching the
//     attacker's slot and no malformed move/position/summon payload since the declaration, the attacker still face-up there with
//     the same code.
//  4. Abstention. If the battle comparison can't be trusted (a face-down target, or text the battle model doesn't cover: damage-
//     calculation changes, piercing, "if this card battles", or a destroy-by-battle effect on a card the model expects to be
//     destroyed or lost), the adapter abstains with a reason and the pilot keeps its baseline behaviour.
// Public data only: the attack declaration, zone contents and card text. Engine/app coordinates: events and zones are app seats;
// prompt candidate controllers are engine players (converted with d.fromEngine).
import {M,R} from '../duel.mjs';
export const REPLAY_DESC='30';
const MZONE=4,BATTLE_PHASES=new Set([8,16,32,64,128]);
const slotOk=c=>!!c&&typeof c==='object'&&(c.controller===0||c.controller===1)&&Number.isInteger(c.location)&&Number.isInteger(c.sequence);
const faceUp=c=>!!c&&!c.hidden&&!!((c.position||0)&5);

// The latest public attack declaration this turn by seat p, still intact. Returns {event, card} or {why}.
export function attackProof(d,p){
 const ev=d.events||[];let ai=-1;
 for(let i=ev.length-1;i>=0;i--){const t=ev[i].type;if(t==='attack'){ai=i;break}if(t==='turn')return {why:'no attack declared this turn'}}
 if(ai<0)return {why:'no attack event in the retained history'};
 const a=ev[ai],f=a.from;if(!slotOk(f)||f.controller!==p||f.location!==MZONE||!(Number.isInteger(a.code)&&a.code>0))return {why:'the latest attack is not ours from a Monster Zone'};
 const hit=s=>slotOk(s)&&s.controller===p&&s.location===MZONE&&s.sequence===f.sequence;
 for(const e of ev.slice(ai+1)){
  if(e.type==='turn'||e.type==='attack'||e.type==='win')return {why:'a new turn, attack or game end since the declaration'};
  if(e.type==='phase'&&!BATTLE_PHASES.has(e.phase))return {why:'the battle phase ended'};
  if((e.type==='move'&&!(slotOk(e.from)&&slotOk(e.to)))||(e.type==='position'&&!slotOk(e.from))||(e.type==='summon'&&!((e.player===0||e.player===1)&&Number.isInteger(e.sequence))))return {why:'a malformed move/position/summon event since the declaration'};
  if((e.type==='move'&&(hit(e.from)||hit(e.to)))||(e.type==='position'&&hit(e.from))||(e.type==='summon'&&e.player===p&&e.sequence===f.sequence))return {why:"something touched the attacker's slot"};
 }
 const card=(d.zone(p,MZONE)||[])[f.sequence];
 if(!faceUp(card)||card.code!==a.code)return {why:'the attacker is no longer face-up in its slot with the same code'};
 return {event:a,card};
}

// Called by the pilot after it decides any prompt. Arms the token only for OUR Yes to a proven description-30 replay question;
// any other decision by this pilot drops an older token.
export function armReplayToken(pilot,d,p,m,response){
 if(m?.type===M.SELECT_YESNO&&String(m.description)===REPLAY_DESC&&response?.type===R.SELECT_YESNO&&response.yes===true&&(m.seat??p)===p){
  const proof=attackProof(d,p);
  pilot.replayToken=proof.card?{handle:d.handle,hist:(d.responseHistory||[]).length,attackId:proof.event.id,seat:p,sequence:proof.event.from.sequence,code:proof.event.code,turn:d.turn}:null;
  pilot.retargetLog?.push({at:'arm',ok:!!proof.card,why:proof.why||null,turn:d.turn});return}
 if(pilot.replayToken&&!(m?.type===M.SELECT_CARD))pilot.replayToken=null;/* an unrelated prompt of ours came first */
}

// The text the battle model (tactics.mjs battleOutcome) does NOT cover. Mikanko reflection and "Cannot be destroyed by battle"
// ARE covered there, so they're left out here.
const MODELLED=/Uzuhime the Manifested Mikanko|Ohime the Manifested Mikanko|Hu-Li the Jewel Mikanko|Ha-Re the Sword Mikanko|Ni-Ni the Mirror Mikanko/;
const CALC=/damage calculation|Damage Step|piercing|inflicts? piercing|If this card battles|When this card battles|battles an? |attacks an? Defen[cs]e Position|battle damage/i;
const DESTROYED=/(?<!Cannot be )destroyed by battle/i;
/* r67.8 (ChatGPT RELAY-259 MED-R677-1): battle-relevant effects can come from the WHOLE public board, not just the two cards in the
   battle (e.g. Toon Kingdom: "If a Toon monster you control would be destroyed by battle ... banish ... instead"). Face-up cards
   other than the attacker and the candidates are scanned per side; negated ones (status bit 1) are skipped; hidden cards are never
   identified. Anything found -> abstain and keep the baseline (we don't project branch-aware outcomes or guess optional choices). */
const THEIR_PROTECT=/would be destroyed by battle|cannot be destroyed by battle|destroyed by battle or card effect, you can|damage calculation|Damage Step|battle damage|piercing|cannot be targeted for attacks|attack target|negate the attack|end the Battle Phase/i;
const THEIR_REACT=/destroyed by battle/i;/* their reaction to a battle destruction: matters only if we expect to destroy */
const OUR_CHANGE=/would be destroyed by battle|damage calculation|Damage Step|battle damage|piercing|gains? \d+ ATK during/i;
const boardText=(d,c)=>String(d.db?.[c.code]?.desc||'').replace(/\(except during the Damage Step\)/gi,'');
/* "(except during the Damage Step)" only limits WHEN an effect can be used; it changes no battle, so it is not counted. */
const text=(d,c)=>String(d.db?.[c.code]?.desc||'').replace(/Cannot be destroyed by battle/gi,'').replace(/\(except during the Damage Step\)/gi,'');

// At the attack-target prompt: {attacker, targets} when the replay provenance and the prompt both hold; {abstain:why} when it's a
// replay we can't safely judge; null when this isn't a post-replay target prompt at all (the pilot then behaves exactly as before).
export function replayRetarget(d,p,m,pilot,battleOutcome,context,enemy){
 const t=pilot?.replayToken;if(!t)return null;
 const hist=d.responseHistory||[],last=hist.at(-1);
 if(t.handle!==d.handle||hist.length!==t.hist+1||!(last&&last.type===R.SELECT_YESNO&&last.yes===true))return null;/* not the accepted Yes's very next prompt */
 const log=r=>{pilot.retargetLog?.push({at:'target',turn:d.turn,...(r.abstain?{abstain:r.abstain}:{attacker:d.db?.[r.attacker.code]?.name||r.attacker.code})});return r};
 if(m?.type!==M.SELECT_CARD||m.min!==1||m.max!==1)return log({abstain:'not a single-select card prompt'});
 if(d.turn!==t.turn||!BATTLE_PHASES.has(d.phase))return log({abstain:'not the same battle phase'});
 if((d.chain||[]).length)return log({abstain:'a chain is open (an effect choice, not an attack target)'});
 const cands=m.selects||[];if(!cands.length)return log({abstain:'no candidates'});
 const targets=cands.map(c=>({c,t:c.location===MZONE&&d.fromEngine(c.controller)===1-p?enemy.find(e=>e.sequence===c.sequence&&e.controller===1-p):null}));
 if(targets.some(x=>!x.t))return log({abstain:'a candidate is not a current opposing Monster Zone card'});
 const proof=attackProof(d,p);if(!proof.card)return log({abstain:proof.why});
 if(proof.event.id!==t.attackId||proof.event.from.sequence!==t.sequence||proof.card.code!==t.code)return log({abstain:'the attack is not the one the Yes continued'});
 const attacker=proof.card;
 if(CALC.test(text(d,attacker))&&!MODELLED.test(d.db?.[attacker.code]?.name||''))return log({abstain:"the attacker's text changes battle in ways the model doesn't cover"});
 for(const {t:target} of targets){
  if(target.unknown||!faceUp(target))return log({abstain:'a face-down target'});
  const name=d.db?.[target.code]?.name||'';if(CALC.test(text(d,target))&&!MODELLED.test(name))return log({abstain:'a target changes battle in ways the model does not cover: '+name});
  const r=battleOutcome(context,attacker,target);if(r.uncertain)return log({abstain:'uncertain battle outcome'});
  if(r.destroyed&&DESTROYED.test(text(d,target)))return log({abstain:'a target the model expects to destroy has its own battle-destruction effect: '+name});
  if(r.lost&&DESTROYED.test(text(d,attacker)))return log({abstain:'the attacker would be destroyed and has its own battle-destruction effect'});
 }
 // r67.8: an effect still resolving after the attack (an activation with no chain end since) is not a clean retarget window.
 {const ev=d.events||[],ai=ev.map(e=>e.type).lastIndexOf('attack'),since=ev.slice(ai+1).map(e=>e.type);if(since.lastIndexOf('activate')>since.lastIndexOf('chainEnd'))return log({abstain:'an effect is still resolving after the attack'})}
 // r67.8 MED-R677-1: whole public board.
 const inBattle=new Set([attacker,...targets.map(x=>x.t)]),anyDestroyed=targets.some(x=>battleOutcome(context,attacker,x.t).destroyed);
 for(const side of [1-p,p])for(const loc of [MZONE,8]){for(const c of d.zone(side,loc)||[]){
  if(!c||inBattle.has(c)||!faceUp(c)||((c.status||0)&1))continue;
  if(inBattle.has(c)||(side===p&&c.sequence===attacker.sequence&&loc===MZONE)||(side!==p&&loc===MZONE&&targets.some(x=>x.t.sequence===c.sequence)))continue;
  const t=boardText(d,c),name=d.db?.[c.code]?.name||String(c.code);
  if(side!==p&&THEIR_PROTECT.test(t))return log({abstain:'public protection or battle change on their board: '+name});
  if(side!==p&&anyDestroyed&&THEIR_REACT.test(t))return log({abstain:'their board reacts to a battle destruction: '+name});
  if(side===p&&OUR_CHANGE.test(t))return log({abstain:'a card on our board changes battle: '+name});
 }}
 return log({attacker,targets});
}

// r67.13 replay guard (Claude, 9 Dec 2026; FINDING seed 518518, dot RELAY-552 row 8). Self-checked, pending dot/Seto review.
// After a battle replay the adapter above abstains whenever battle text is on the board (Maiden of White, Lunar Rabbit ...). The
// baseline then answered Yes to "continue this attack?" and its threat ranking picked the strongest defender: Cocatorium 1300
// and Fallen of the White Dragon 1800 attacked a 4000 DEF Blue-Eyes Ultimate Spirit Dragon (4900 self-damage, the game).
// This guard only uses the public board and printed/current stats. It never adds an attack; it can only
//  A. answer No to the replay question when EVERY opposing monster is a face-up sure loss for the proven attacker, or
//  B. on the target prompt right after our replay Yes, swap a sure-loss pick for a candidate that is not a sure loss.
// A sure loss = target in Attack with ATK above ours, or in Defence with DEF above our ATK. Face-down or unknown targets are never
// a sure loss. Attackers whose own text changes battle (Mikanko reflection, piercing, direct attack, damage calculation ...) are
// left alone, as are attackers the attack proof can't identify.
const DIRECT=/attack directly|attack your opponent directly/i;
const lossOf=(a,t)=>{if(!t||t.unknown||!faceUp(t))return null;const atk=a.attack||0;if(t.position&1)return (t.attack||0)>atk?{lp:(t.attack||0)-atk}:{lp:0,destroy:(t.attack||0)<atk,dmg:atk-(t.attack||0)};return (t.defense||0)>atk?{lp:(t.defense||0)-atk}:{lp:0,destroy:true,dmg:0}};
const plainAttacker=(d,a)=>{const n=d.db?.[a.code]?.name||'',t=text(d,a);return !MODELLED.test(n)&&!CALC.test(t)&&!DIRECT.test(t)};
// The AI's search worker only gets a sanitized public snapshot (no event list, no response history), so it can't run attackProof.
// The main thread therefore exports this public fact with the seat context (ai/knowledge.mjs exportSeatContext): at the replay
// question, or at the target prompt straight after a Yes, which of our monsters is attacking. Attack declarations are public.
export function replayAttackFact(d,p){
 const m=d.prompt;if(!m||(m.seat!==undefined&&m.seat!==p))return null;
 const hist=d.responseHistory||[],last=hist.at(-1);
 const kind=m.type===M.SELECT_YESNO&&String(m.description)===REPLAY_DESC?'question':m.type===M.SELECT_CARD&&d.hint===549&&last?.type===R.SELECT_YESNO&&last.yes===true?'target':null;
 if(!kind)return null;const proof=attackProof(d,p);
 return proof.card?{kind,seat:p,sequence:proof.event.from.sequence,code:proof.card.code,turn:d.turn,actionIndex:hist.length}:null;
}
const replayAttacker=(d,p,kind)=>{
 const f=d.replayAttack??replayAttackFact(d,p);
 if(!f||f.kind!==kind||f.seat!==p||f.turn!==d.turn||f.actionIndex!==(d.responseHistory||[]).length||!BATTLE_PHASES.has(d.phase))return null;
 const card=(d.zone(p,MZONE)||[])[f.sequence];return faceUp(card)&&card.code===f.code?card:null;
};
export function replayGuard(pilot,d,p,m,response){
 if(pilot?.replayGuardOff)return null;/* tests only: the pre-r67.13 baseline */
 if(m?.type===M.SELECT_YESNO&&String(m.description)===REPLAY_DESC&&response?.type===R.SELECT_YESNO&&response.yes===true&&(m.seat??p)===p){
  const a=replayAttacker(d,p,'question');if(!a||!plainAttacker(d,a))return null;
  const foes=(d.zone(1-p,MZONE)||[]).filter(Boolean);if(!foes.length)return null;
  const out=foes.map(t=>lossOf(a,t));if(out.some(x=>!x||!x.lp))return null;
  const name=d.db?.[a.code]?.name||String(a.code);
  return {response:{type:R.SELECT_YESNO,yes:false},rule:'Call off the attack',reason:`The attack can be replayed, but every opposing monster would cost us LP to attack. The pilot calls it off.`};
 }
 if(m?.type===M.SELECT_CARD&&d.hint===549&&m.min===1&&m.max===1){
  const a=replayAttacker(d,p,'target');if(!a||!plainAttacker(d,a))return null;
  const cands=(m.selects||[]).map((c,i)=>{const tg=c.location===MZONE&&d.fromEngine(c.controller)===1-p?(d.zone(1-p,MZONE)||[])[c.sequence]:null;return {i,tg,o:tg?lossOf(a,tg):null}});
  const pick=(response?.indicies||[])[0];const cur=cands.find(x=>x.i===pick);if(!cur||!cur.o||!cur.o.lp)return null;
  const ok=cands.filter(x=>!x.o||!x.o.lp);if(!ok.length)return null;
  ok.sort((x,y)=>((y.o?.destroy?1000:0)+(y.o?.dmg||0))-((x.o?.destroy?1000:0)+(x.o?.dmg||0)));
  const name=c=>d.db?.[c?.code]?.name||'that monster';
  return {response:{type:R.SELECT_CARD,indicies:[ok[0].i]},rule:'Pick a different target',reason:`Attacking ${name(cur.tg)} would cost us ${cur.o.lp} LP. The pilot attacks ${name(ok[0].tg)} instead.`};
 }
 return null;
}
