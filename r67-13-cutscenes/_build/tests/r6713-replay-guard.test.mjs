// r67.13 (Claude, 9 Dec 2026): replay guard - no attacking into a wall after a battle replay (FINDING seed 518518, dot RELAY-552 row 8).
// Synthetic public views only; the live check is the seed 518518 Watch duel (see the candidate note). Self-checked, not independent.
import test from 'node:test';import assert from 'node:assert/strict';
import {replayGuard,replayAttackFact} from '../dist/ai/battle-retarget.mjs';import {M,R} from '../dist/duel.mjs';
const db={1:{name:'Cocatorium the Heavy Metal Avian',desc:'A plain test attacker.'},2:{name:'Blue-Eyes Ultimate Spirit Dragon',desc:''},3:{name:'Blue-Eyes White Dragon',desc:''},4:{name:'Maiden of White',desc:''},5:{name:'Ha-Re the Sword Mikanko',desc:'damage calculation'}};
const mon=(code,controller,sequence,position,attack,defense)=>({code,controller,location:4,sequence,position,attack,defense});
function view({foes,attacker=mon(1,0,1,1,1300,900),kind='question',events=true,fact,hist=10,pick=0}){
 const own=[null,attacker],their=foes;const zones={0:own,1:their};
 const d={db,turn:3,phase:8,hint:kind==='target'?549:0,fromEngine:p=>p,zone:(p,l)=>l===4?zones[p]:[],chain:[],
  events:events?[{type:'turn',id:1},{type:'attack',id:5,from:{controller:0,location:4,sequence:1},code:attacker.code}]:[],
  responseHistory:Array.from({length:hist},()=>({type:R.SELECT_IDLECMD}))};
 if(kind==='target')d.responseHistory[hist-1]={type:R.SELECT_YESNO,yes:true};
 d.prompt=kind==='question'?{type:M.SELECT_YESNO,description:'30',seat:0}:{type:M.SELECT_CARD,min:1,max:1,seat:0,selects:foes.filter(Boolean).map(f=>({controller:1,location:4,sequence:f.sequence,code:f.code}))};
 if(fact!==undefined)d.replayAttack=fact;
 const resp=kind==='question'?{type:R.SELECT_YESNO,yes:true}:{type:R.SELECT_CARD,indicies:[pick]};return {d,resp};
}
const wall=[mon(2,1,0,4,4500,4000),mon(3,1,1,1,3000,2500)],withMaiden=[mon(2,1,0,4,4500,4000),mon(3,1,1,1,3000,2500),mon(4,1,2,4,0,0)];
test('(R67.13-1) replay question: every opposing monster beats the attacker -> answer No',()=>{
 const {d,resp}=view({foes:wall});const g=replayGuard({},d,0,d.prompt,resp);assert.deepEqual(g.response,{type:R.SELECT_YESNO,yes:false});
});
test('(R67.13-2) replay question: one beatable target (Maiden 0 DEF) or a face-down monster -> keep Yes',()=>{
 let {d,resp}=view({foes:withMaiden});assert.equal(replayGuard({},d,0,d.prompt,resp),null);
 ({d,resp}=view({foes:[mon(2,1,0,4,4500,4000),{...mon(3,1,1,10,0,0),hidden:true}]}));assert.equal(replayGuard({},d,0,d.prompt,resp),null);
});
test('(R67.13-3) target right after our replay Yes: a 4000 DEF wall pick is swapped for Maiden; a safe pick is kept',()=>{
 let {d,resp}=view({foes:withMaiden,kind:'target',pick:0});let g=replayGuard({},d,0,d.prompt,resp);assert.deepEqual(g.response,{type:R.SELECT_CARD,indicies:[2]});
 ({d,resp}=view({foes:withMaiden,kind:'target',pick:2}));assert.equal(replayGuard({},d,0,d.prompt,resp),null);
});
test('(R67.13-4) search worker view (no events): the exported public fact drives the same answer; a stale fact does nothing',()=>{
 const main=view({foes:withMaiden,kind:'target',pick:0}).d,fact=replayAttackFact(main,0);assert.deepEqual({kind:fact.kind,sequence:fact.sequence,code:fact.code},{kind:'target',sequence:1,code:1});
 let {d,resp}=view({foes:withMaiden,kind:'target',pick:0,events:false,fact});assert.deepEqual(replayGuard({},d,0,d.prompt,resp).response.indicies,[2]);
 ({d,resp}=view({foes:withMaiden,kind:'target',pick:0,events:false,fact:{...fact,actionIndex:fact.actionIndex-1}}));assert.equal(replayGuard({},d,0,d.prompt,resp),null);
 ({d,resp}=view({foes:withMaiden,kind:'target',pick:0,events:false,fact:null}));assert.equal(replayGuard({},d,0,d.prompt,resp),null);
});
test('(R67.13-5) an attacker whose text changes battle (Mikanko) and a fresh declaration (no Yes before it) are left alone',()=>{
 let {d,resp}=view({foes:wall,attacker:mon(5,0,1,1,1300,900)});assert.equal(replayGuard({},d,0,d.prompt,resp),null);
 ({d,resp}=view({foes:withMaiden,kind:'target',pick:0}));d.responseHistory[d.responseHistory.length-1]={type:R.SELECT_BATTLECMD,action:1,index:0};assert.equal(replayGuard({},d,0,d.prompt,resp),null);
});
