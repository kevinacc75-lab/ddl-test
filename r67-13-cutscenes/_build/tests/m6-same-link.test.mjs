// build-M5-2026-12-12-0900 (Claude): Seto RELAY-617 F1 (Kashtira Preparations' Summon riding on its activation link is named)
// and F3 (Toon World's link says the 1000 LP is paid). Real engine events from a scenario duel; display logic only.
import test from 'node:test';import assert from 'node:assert/strict';
const L=await import(new URL('./lib/engine-scenario.mjs',import.meta.url));
const {createSameLink,linkLabelFor}=await import(new URL('../dist/same-link.mjs',import.meta.url));
const {effectFocus}=await import(new URL('../dist/effect-focus.mjs',import.meta.url));
const build=await L.loadBuild(true),{M}=build;
const quiet=f=>{const l=console.log,w=console.warn;console.log=()=>{};console.warn=()=>{};try{return f()}finally{console.log=l;console.warn=w}};
function activate(deckId,card,extra,yes){
 const d=quiet(()=>L.scenario(build,{decks:[L.deck(deckId),L.deck('branded')],first:0,seed:11,place:[{p:0,code:card,location:L.LOC.HAND},...extra]}));
 let done=false,asked=null;for(let i=0;i<400&&d.prompt;i++){const m=d.prompt,c=d.choices();
  if(!done&&m.seat===0&&m.type===M.SELECT_IDLECMD){const k=(m.activates||[]).findIndex(a=>a.code===card);if(k>=0){done=true;quiet(()=>d.respond(c.find(o=>o.response.action===5&&o.response.index===k).response));continue}}
  if(m.type===M.SELECT_EFFECTYN&&m.code===card){asked=m.description;quiet(()=>d.respond(c.find(o=>o.label===(yes?'Yes':'No')).response));continue}
  if(done&&d.events.some(e=>e.type==='activate'&&e.code===card)&&(asked!==null||!extra.length))break;
  quiet(()=>d.respond(L.answer(build,d)))}
 return {events:d.events.map(e=>({...e})),asked};
}
const PREP=21639276,TW=15259703,FENRIR=32909498;
const label=(c)=>linkLabelFor(c,effectFocus(c.code,c.focusDescription||c.description,L.db,c));
test('Kashtira Preparations: Yes to its effect names the Summon on the link; No keeps "Activate"',()=>{
 for(const yes of [true,false]){const {events,asked}=activate('kashtira',PREP,[{p:0,code:FENRIR,location:L.LOC.REMOVED,position:L.POS.ATK}],yes);
  assert.equal(Number(asked),94,'the engine asks with system string 94');
  const s=createSameLink(()=>L.db);const seen=[];s.observe(events,(chain,code,fd)=>seen.push([chain,code,fd]));
  const act=events.find(e=>e.type==='activate'&&e.code===PREP);
  const link={code:PREP,description:act.description,focusDescription:act.focusDescription,effectLocation:act.effectLocation??8};
  if(yes){assert.equal(seen.length,1);assert.equal(label(link),'Summon a Kashtira: hand or banishment');assert.equal(s.nameFor(act.chain,PREP),String((BigInt(PREP)<<20n)));
   const res={type:'resolve',chain:act.chain,code:PREP,description:'0'};s.observe([res]);assert.equal(res.focusDescription,link.focusDescription,'resolution keeps the name');
   s.observe([{type:'chainEnd'}]);assert.equal(s.nameFor(act.chain,PREP),undefined)}
  else{assert.equal(seen.length,0);assert.equal(label(link),'Activate Kashtira Preparations')}}
});
test('the Yes only names the link it follows directly (other card, other player, or an event in between: no name)',()=>{
 const base=[{type:'activate',code:PREP,player:0,chain:1,description:'0'}],yes={type:'effectChosen',code:PREP,player:0,description:'94',option:false,linkedChain:null};
 for(const [why,list] of Object.entries({'other player':[...base,{...yes,player:1}],'other card':[...base,{...yes,code:TW}],'event between':[...base,{type:'move'},yes],'during resolution':[...base,{...yes,linkedChain:1}],'unmapped card':[{...base[0],code:13935001},{...yes,code:13935001}]})){
  const s=createSameLink(()=>L.db);const ev=list.map(e=>({...e}));s.observe(ev);assert.equal(ev[0].focusDescription,undefined,why)}
});
test('Toon World: on the chain the line says the 1000 LP is paid',()=>{
 const {events}=activate('toon',TW,[],false),act=events.find(e=>e.type==='activate'&&e.code===TW);
 assert.equal(label({code:TW,description:act.description,effectLocation:8}),'Toon World activated · 1000 LP paid');
 assert.equal(label({code:PREP,description:'0',effectLocation:8}),'Activate Kashtira Preparations','other cards unchanged');
});
test('2100 (dot RELAY-624 B): Mind Scan: Yes to its effect names "declare and negate" on the link; No keeps "Activate Mind Scan"',()=>{
 const MS=34298391;
 for(const yes of [true,false]){const {events,asked}=activate('toonfriend',MS,[{p:0,code:21296502,location:L.LOC.GRAVE},{p:0,code:27699122,location:L.LOC.GRAVE}],yes);
  assert.equal(Number(asked),94,'the engine asks with system string 94');
  const s=createSameLink(()=>L.db);const seen=[];s.observe(events,(chain,code,fd)=>seen.push([chain,code,fd]));
  const act=events.find(e=>e.type==='activate'&&e.code===MS);
  const link={code:MS,description:act.description,focusDescription:act.focusDescription,effectLocation:act.effectLocation??8};
  if(yes){assert.equal(seen.length,1);assert.equal(label(link),'Name a card: negate activated effects')}
  else{assert.equal(seen.length,0);assert.equal(label(link),'Activate Mind Scan')}}
});
