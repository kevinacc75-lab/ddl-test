// r67.13 (Claude, 10 Dec 2026): dot RELAY-566. Short phone "Next" lines point at real steps and stay short; the loading message has one wording. Self-checked, not independent.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const D=new URL('../dist/',import.meta.url),src=f=>readFileSync(new URL(f,D),'utf8');
const {NEXT_SHORT}=await import(new URL('theatre/next-short.mjs',D)),{BRANDED_ROUTES}=await import(new URL('theatre/routes-branded.mjs',D));
test('46 short lines, each for a real step, 45 characters or fewer with "Next: "',()=>{let n=0;for(const [id,steps] of Object.entries(NEXT_SHORT)){const r=BRANDED_ROUTES.find(r=>r.id===id);assert.ok(r,id);for(const [k,t] of Object.entries(steps)){n++;assert.ok(r.steps[k-1],id+' '+k);assert.ok(('Next: '+t).length<=45,t)}}assert.equal(n,46)});
test('saved for offline use',()=>{const a=JSON.parse(src('offline-assets.json'));for(const f of ['./theatre/next-short.mjs','./log-lines.mjs'])assert.ok(a.includes(f),f)});
test('the slow-start message from the worker is the one the field shows',()=>{assert.ok(src('worker.mjs').includes("message:'Still getting the computer players ready…'"));assert.ok(src('app.mjs').includes('/^Still /.test(x.message)'))});
