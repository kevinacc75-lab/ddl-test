// 10 Dec 2026 (Claude): leaving a duel whose computer players are still getting ready must not stop the next duel.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const src=fs.readFileSync(new URL('../dist/worker.mjs',import.meta.url),'utf8');
const pick=(from,to)=>{const a=src.indexOf(from);assert.ok(a>=0,from);return src.slice(a,src.indexOf(to,a))};
const make=()=>{const timers=[],posts=[],workers=[];const body=pick('let warmStop=null;','\nfunction planned(){')+'\n'+pick('function cancelThink(','\n');
 class W{constructor(){workers.push(this)}postMessage(){}terminate(){this.dead=true}}
 const api=new Function('Worker','setTimeout','clearTimeout','postMessage',`let thinkWorker,thinking=null,thinkTimeout,thinkReady;${body};return {warm:warmThinkWorker,cancel:cancelThink}`)(W,(f,ms)=>{const t={f,ms,on:true};timers.push(t);return t},t=>{if(t)t.on=false},m=>posts.push(m));
 return {...api,timers,posts,workers,live:()=>timers.filter(t=>t.on)}};
test('leaving ends the wait without an error and leaves no timer behind',async()=>{const m=make();const p=m.warm();m.cancel();await p;assert.equal(m.live().length,0);assert.ok(m.workers[0].dead);
 const q=m.warm();assert.equal(m.workers.length,2);m.workers[1].onmessage({data:{type:'ready'}});await q;assert.equal(m.live().length,0)});
test('a slow start says so, then stops at 45 s',async()=>{const m=make();const p=m.warm();assert.deepEqual(m.live().map(t=>t.ms).sort((a,b)=>a-b),[12000,45000]);m.timers.find(t=>t.ms===12000).f();assert.equal(m.posts[0].type,'load-progress');m.timers.find(t=>t.ms===45000).f();await assert.rejects(p)});
test('a failed start can be tried again',async()=>{const m=make();const p=m.warm();m.workers[0].onerror({});await assert.rejects(p);m.cancel();const q=m.warm();m.workers[1].onmessage({data:{type:'ready'}});await q});
test('a replaced start stops before it touches shared state, and its error is ignored',()=>{assert.match(src,/await warmThinkWorker\(\);if\(run!==generation\)return;/);assert.match(src,/catch\(e\)\{if\(x\.run&&x\.run!==generation\)return;/)});
