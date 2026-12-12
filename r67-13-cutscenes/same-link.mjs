// build-M5-2026-12-12-0900 (Claude; Seto RELAY-617 F1/F3, Kevy priority 2 "say which effect"). Display only; no engine change.
// F1: activating Kashtira Preparations puts the card on the chain with description 0, THEN the engine asks "Use Kashtira
// Preparations's effect?" (Yes/No, system string 94; event order seen in a Node engine probe, 12 Dec). The link kept
// description 0, so the stack said "Activate Kashtira Preparations" and never named the Summon riding on that link.
// When that Yes (an effectChosen outside resolution, same card and player) comes straight after the card's own
// description-0 activation, the link is named by that effect: the Yes's own effect id if it is one of the card's, else
// (system string 94) the card's free-chain effect in SAME_LINK_INDEX (only cards checked so far). The name is kept for
// that link's resolution; cleared at chain end.
// F3: Toon World's "Pay 1000 LP: activate Toon World" names the step before the cost; on the chain the LP is paid.
// 2100 (dot RELAY-624 B): Mind Scan works the same way (Node engine probe 12 Dec: activation description 0, then Yes/No with
// system string 94, then Declare a card name); Yes names its declare-and-negate effect (Stringid 0). Lunalight Serenade Dance's
// index 0 is a Fusion Summon trigger; its same-link Yes was not reached in the engine, so it stays unmapped (generic).
export const SAME_LINK_INDEX={21639276:0,34298391:0};
export const AFTER_COST={15259703:'Toon World activated · 1000 LP paid'};
export function createSameLink(db){let lastAct=null;const names=new Map();
 const sid=(code,i)=>String((BigInt(code)<<20n)+BigInt(i));
 return {names,
  observe(list,onName){for(const e of list||[]){
   if(e.type==='activate'){lastAct=String(e.description??0)==='0'&&!e.focusDescription?e:null;continue}
   if(e.type==='effectChosen'&&!e.option&&!e.linkedChain&&lastAct&&e.code===lastAct.code&&e.player===lastAct.player){const act=lastAct;lastAct=null;
    let n=0n;try{n=BigInt(e.description??0)}catch{}const card=db()?.[act.code],own=n>=10000n&&Number(n>>20n)===Number(card?.alias||act.code);
    const fd=own?String(n):n===94n&&SAME_LINK_INDEX[act.code]!=null?sid(act.code,SAME_LINK_INDEX[act.code]):null;
    if(fd){act.focusDescription=fd;names.set(act.chain,{code:act.code,fd});onName?.(act.chain,act.code,fd)}continue}
   if(e.type==='resolve'){const k=names.get(e.chain);if(k&&k.code===e.code&&!e.focusDescription)e.focusDescription=k.fd}
   if(e.type==='chainEnd')names.clear();
   if(e.type!=='effectChosen')lastAct=null}},
  nameFor(chain,code){const k=names.get(chain);return k&&k.code===code?k.fd:undefined},
  reset(){lastAct=null;names.clear()}};
}
// The stack line for a link: the after-cost line for a paid-cost activation, else the effect name.
export function linkLabelFor(c,focus){return (!c.focusDescription&&String(c.description??0)==='0'&&AFTER_COST[c.code])||focus?.label||'Card effect'}
