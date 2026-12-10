// r67.13 (Claude, 10 Dec 2026): Seto B-F4 / B-F6. Deck moves in the duel log, and "you" / deck names instead of Deck A / B. Self-checked, not independent.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,readdirSync} from 'node:fs';import {gunzipSync} from 'node:zlib';
const D=new URL('../dist/',import.meta.url),json=f=>JSON.parse(readFileSync(new URL(f,D),'utf8')),gz=f=>JSON.parse(gunzipSync(readFileSync(new URL(f,D))));
const {DeckMoveLog,sideLabels,plainSides,shortDeck}=await import(new URL('log-lines.mjs',D));const {Duel,M}=await import(new URL('duel.mjs',D));const {playRoute}=await import(new URL('combo-theatre.mjs',D));
const db=gz('cards.json.gz'),scripts=gz('scripts.json.gz'),decks=json('decks.json').decks;
const routes=[];for(const f of readdirSync(new URL('theatre/',D)).filter(f=>/^routes-.*\.mjs$/.test(f))){const m=await import(new URL('theatre/'+f,D));for(const v of Object.values(m))if(Array.isArray(v))routes.push(...v.filter(r=>r?.steps&&r.id));else if(v?.steps&&v.id)routes.push(v)}
const unique=[...new Map(routes.map(r=>[r.id,r])).values()];
const play=async(route,tap)=>{const duel=await Duel.create(db,scripts);if(tap)new DeckMoveLog(M).install(duel);const r=await playRoute(route,{db,scripts,decks,duel});const out={ok:r.ok,error:r.error,responses:JSON.stringify(duel.responseHistory,(k,v)=>typeof v==='bigint'?String(v):v),log:duel.log.map(e=>e.text),seat:r.seat};duel.stop();return out};
test('every Theatre route plays the same choices with the log helper on; only lines are added',async()=>{
 assert.ok(routes.length>20,'routes found: '+routes.length);let added=0;
 for(const r of unique){const a=await play(r,false),b=await play(r,true);assert.equal(b.ok,a.ok,r.id);assert.equal(b.responses,a.responses,r.id);
  let i=0;const extra=[];for(const line of b.log){if(i<a.log.length&&line===a.log[i])i++;else extra.push(line)}assert.equal(i,a.log.length,r.id+': an old line is missing');
  for(const x of extra)assert.match(x,/ \(Deck [AB]\) · (Deck → .+|.+ → Deck)$/,r.id);added+=extra.length;if(process.env.SHOW===r.id)console.log(b.log.join('\n'))}
 console.log('routes',unique.length,'lines added',added);assert.ok(added>unique.length)});
test('a search names the card only because the engine shows it',()=>{
 const run=(msgs)=>{const d={log:[],fromEngine:p=>p,name:c=>'Card '+c,record(text){this.log.push({text})},handleMessage(){}};new DeckMoveLog(M).install(d);for(const m of msgs)d.handleMessage(m);return d.log.map(e=>e.text)};
 const search={type:M.MOVE,card:7,from:{controller:0,location:1,sequence:3,position:8},to:{controller:0,location:2,sequence:5,position:8}};
 assert.deepEqual(run([search,{type:M.CONFIRM_CARDS,player:1,cards:[{code:7,controller:0,location:2,sequence:5}]},{type:M.CHAIN_END}]),['Card 7 (Deck A) · Deck → Hand']);
 assert.deepEqual(run([search,{type:M.CHAIN_END}]),['A card (Deck A) · Deck → Hand']);
 assert.deepEqual(run([{type:M.MOVE,card:7,from:{controller:1,location:2,position:8},to:{controller:1,location:1,position:8}}]),['A card (Deck B) · Hand → Deck']);
 assert.deepEqual(run([{type:M.MOVE,card:7,from:{controller:1,location:1,position:8},to:{controller:1,location:16,position:1}}]),['Card 7 (Deck B) · Deck → Graveyard']);
 assert.deepEqual(run([{type:M.MOVE,card:7,from:{controller:1,location:1,position:8},to:{controller:1,location:8,position:10}}]),['A card (Deck B) · Deck → Spell / Trap zone'],'a card Set from the Deck stays hidden')});
test('a fault in the helper never reaches the duel',()=>{const d={log:[],fromEngine(){throw Error('x')},record(){throw Error('y')},handleMessage:()=>'kept'};new DeckMoveLog(M).install(d);assert.equal(d.handleMessage({type:M.MOVE,card:7,from:{controller:0,location:1},to:{controller:0,location:16}}),'kept')});
test('side names',()=>{const two=[{name:"Kevy's Branded Deck"},{name:'Toons (2026)'}];
 assert.deepEqual(sideLabels(two,0),['you','Toons 2026']);assert.deepEqual(sideLabels(two,1),["Kevy's Branded",'you']);assert.deepEqual(sideLabels(two),["Kevy's Branded",'Toons 2026']);
 assert.deepEqual(sideLabels([two[0],two[0]],0),['you','opponent']);assert.deepEqual(sideLabels([two[0],two[0]]),['Deck A','Deck B']);assert.equal(shortDeck('Ink Riot'),'Ink Riot');
 assert.equal(plainSides('Ash Blossom & Joyous Spring #1 (Deck B) · Hand → Graveyard',['you','Ink Riot']),'Ash Blossom & Joyous Spring #1 (Ink Riot) · Hand → Graveyard')});
// 10 Dec, build 1300: the reader's own hidden card is named to them only.
const view=msgs=>{const d={log:[],fromEngine:p=>p,name:c=>'Card '+c,record(text,kind){this.log.push({text,kind})},handleMessage(m){if(m.type===M.MOVE&&m.from.location!==1&&m.to.location!==1)this.record('A card · Hand → Spell / Trap zone','move')}},tap=new DeckMoveLog(M);tap.install(d);for(const m of msgs)d.handleMessage(m);return {stored:d.log.map(e=>e.text),as:seat=>tap.forView(d.log,seat).map(e=>e.text)}};
test('your own Set card is named to you, never to the other seat or in the stored log',()=>{
 const v=view([{type:M.MOVE,card:7,from:{controller:0,location:2,position:8},to:{controller:0,location:8,position:10}}]);
 assert.deepEqual(v.stored,['A card · Hand → Spell / Trap zone']);assert.deepEqual(v.as(0),['Card 7 (Deck A) · Hand → Spell / Trap zone, Set face-down']);
 for(const seat of [1,null])assert.deepEqual(v.as(seat),['A card (Deck A) · Hand → Spell / Trap zone, Set face-down'])});
test('an unshown search and a hand card put back are named to their player only; a card banished face-down from the Deck to nobody',()=>{
 const a=view([{type:M.MOVE,card:7,from:{controller:1,location:1,position:8},to:{controller:1,location:2,position:8}},{type:M.CHAIN_END}]);assert.deepEqual(a.as(1),['Card 7 (Deck B) · Deck → Hand']);assert.deepEqual(a.as(0),['A card (Deck B) · Deck → Hand']);
 const b=view([{type:M.MOVE,card:7,from:{controller:1,location:2,position:8},to:{controller:1,location:1,position:8}}]);assert.deepEqual(b.as(1),['Card 7 (Deck B) · Hand → Deck']);assert.deepEqual(b.as(0),['A card (Deck B) · Hand → Deck']);
 const c=view([{type:M.MOVE,card:7,from:{controller:1,location:1,position:8},to:{controller:1,location:32,position:10}}]);for(const s of [0,1,null])assert.deepEqual(c.as(s),['A card (Deck B) · Deck → Banished'])});
test('every route: each extra name on screen belongs to the reader, and the stored log does not change',async()=>{let own=0,other=0;
 for(const r of unique){const duel=await Duel.create(db,scripts),tap=new DeckMoveLog(M);tap.install(duel);const original=duel.handleMessage,truth=new Map();/* truth: who could see each privately moved card, read from the engine message itself */
  duel.handleMessage=function(m){const n=this.log.length,x=original.call(this,m);if(m.type===M.MOVE)for(const e of this.log.slice(n))if(e.text.startsWith('A card'))truth.set(e,{from:this.fromEngine(m.from.controller),to:this.fromEngine(m.to.controller),name:this.name(m.card)});return x};
  await playRoute(r,{db,scripts,decks,duel});const before=JSON.stringify(duel.log.map(e=>e.text));
  for(const seat of [0,1,null])tap.forView(duel.log,seat).forEach((e,i)=>{const raw=duel.log[i];if(e===raw)return;assert.ok(raw.text.startsWith('A card'),r.id);const named=!e.text.startsWith('A card (Deck ');if(!named){other++;return}assert.notEqual(seat,null,r.id);const t=truth.get(raw);if(t){assert.ok(t.from===seat||t.to===seat,r.id+': '+e.text);assert.ok(e.text.startsWith(t.name+' (Deck '),r.id)}own++});
  assert.equal(JSON.stringify(duel.log.map(e=>e.text)),before);duel.stop()}
 console.log('own names shown',own,'kept hidden',other);assert.ok(own>0&&other>own)});
