// build-M5-2026-12-12-0900: dot's 48 indexed labels (RELAY-615) and Seto RELAY-617 F2 "their" titles.
// build-M5-2026-12-12-0600: three titles follow dot's 12 Dec 03:10 note (True Light x2, Kashtira Preparations), pending Seto's fact check.
// M6 (11 Dec 2026, Claude): Kevy priority 2 "tell me which effect I'm about to use" / Seto RELAY-599 F1.
// The page shows TCG wording (text-overrides-tcg.json); response-window rows must still name the effect.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
globalThis.onmessage=null;
const {describeChainCandidate,buildChainPromptModel}=await import(new URL('../dist/human-flow.mjs',import.meta.url));
const {matchShownClause}=await import(new URL('../dist/effect-focus.mjs',import.meta.url));
const {applyTextOverrides}=await import(new URL('../dist/library-worker.mjs',import.meta.url));
const {ZERO_TITLES,PLAIN_ACTIVATIONS,TITLE_PATCHES}=await import(new URL('../dist/effect-zero.mjs',import.meta.url));
const {M}=await import(new URL('../dist/duel.mjs',import.meta.url));
const raw=()=>JSON.parse(gunzipSync(fs.readFileSync('dist/cards.json.gz')));
const tcg=()=>{const db=raw();applyTextOverrides(db,JSON.parse(fs.readFileSync('dist/text-overrides-tcg.json')).cards);return db};
const sid=(code,n)=>(BigInt(code)<<20n)+BigInt(n);
const row=(db,code,description,location,extra)=>describeChainCandidate({code,description,location},db,[],0,extra);

for(const [label,db] of [['bundled text',raw()],['TCG text shown on the page',tcg()]]){
 test(`${label}: True Light names each of its two effects`,()=>{
  assert.equal(row(db,62089826,sid(62089826,1),8).effectLabel,'Summon Blue-Eyes White Dragon');
  assert.equal(row(db,62089826,sid(62089826,2),8).effectLabel,'Set a Spell/Trap that mentions Blue-Eyes');
  assert.equal(row(db,62089826,0n,8).effectLabel,'Activate True Light'); // JOB E (12 Dec): not "no printed effect resolves yet"
  assert.equal(row(db,62089826,0n,16).effectLabel,'Destroy all your monsters');
 });
 test(`${label}: Graceful & Skull Dice, Dark Time Wizard, Swiftwind Panther Warrior are named`,()=>{
  assert.equal(row(db,76630812,sid(76630812,0),2).clauseStatus,'mapped');
  assert.equal(row(db,76630812,sid(76630812,1),16).clauseStatus,'mapped');
  assert.equal(row(db,40235813,sid(40235813,0),8).clauseStatus,'mapped');
  assert.equal(row(db,77482666,sid(77482666,0),4).effectLabel,'Tribute: summon or send to GY');
 });
 test(`${label}: hand traps with no engine description are named`,()=>{
  assert.equal(row(db,59438930,0n,2).effectLabel,'Send to GY: destroy the activating card');
  assert.equal(row(db,27204311,0n,2).effectLabel,'Tribute face-up monsters; summon Nibiru'); // JOB E
  assert.equal(row(db,32909498,0n,4).effectLabel,'Banish their face-up card face-down'); // Seto RELAY-617 F2
  assert.equal(row(db,94392192,0n,4).effectLabel,'Banish 1 of their top cards face-down'); // Seto RELAY-617 F2
  assert.equal(row(db,10443957,0n,4,{chain:2}).effectLabel,'Detach 1: negate and destroy');
  assert.equal(row(db,24224830,0n,2).effectLabel,'Activate the card · its printed effect');
 });
}
test('reviewed names win over database hint strings, and "Affected by" client hints never name an effect',()=>{const db=tcg();
 assert.equal(row(db,60303688,sid(60303688,1),4).effectLabel,'Search a different Dogmatika card'); // JOB E (was the database hint)
 assert.equal(row(db,60303688,sid(60303688,1),4).clauseNote,'');
 const fake=describeChainCandidate({code:94145021,description:sid(94145021,1),location:2},db);
 assert.notEqual(fake.effectLabel.slice(0,11),'Affected by');
});
test('matchShownClause returns a literal slice of the shown text, or null',()=>{const db=tcg(),t=db[62089826].desc;
 const got=matchShownClause(t,'You can activate 1 of these effects;\r\n● Special Summon 1 "Blue-Eyes White Dragon" from your hand or GY.');
 assert.ok(got&&t.includes(got)&&/Special Summon 1/.test(got));
 assert.equal(matchShownClause(t,'Draw 2 cards, then discard 1 card from your hand to the graveyard.'),null);
});
test('effect-zero.mjs clauses are literal bundled text and titles fit 40 characters',()=>{const db=raw();
 for(const [code,list] of Object.entries(ZERO_TITLES))for(const v of list){assert.ok(db[code].desc.includes(v.clause),code);assert.ok(v.title.length<=40,code)}
 for(const code of Object.keys(PLAIN_ACTIVATIONS))assert.ok(db[code].type&(131072|524288),code+' is Continuous or Field');
});
test('a two-row True Light window shows two different effect names',()=>{const db=tcg();
 const state={revision:1,finished:false,chain:[],prompt:{type:M.SELECT_CHAIN,forced:false,selects:[{code:62089826,description:sid(62089826,1),location:8,sequence:1,controller:0},{code:62089826,description:sid(62089826,2),location:8,sequence:1,controller:0}]}};
 const m=buildChainPromptModel({state,db});
 assert.equal(m.candidates.length,2);assert.notEqual(m.candidates[0].effectLabel,m.candidates[1].effectLabel);
 for(const c of m.candidates)assert.equal(c.clauseNote,'');
});
test('2100 (Seto RELAY-605 F1): Mulcharmy Fuwalos in the GY names its End Phase hand trim',()=>{for(const db of [raw(),tcg()]){
 const r=row(db,42141493,0n,16);assert.equal(r.clauseStatus,'mapped');assert.equal(r.effectLabel,'End Phase: trim hand to their cards +6');
 assert.notEqual(row(db,42141493,sid(42141493,0),2).effectLabel,'End Phase: trim hand to their cards +6');}
});
test('2100 (Seto RELAY-605 F3): Kashtira Fenrir on the field is named for its Yes/No question',()=>{const db=tcg();
 const r=row(db,32909498,0n,4);assert.equal(r.clauseStatus,'mapped');assert.equal(r.effectLabel,'Banish their face-up card face-down');
});
test('0600 (Seto RELAY-616 F1): the live Fenrir / Ogre Yes/No (description 221) is named; cards with no reviewed name stay unnamed',()=>{const db=tcg();
 const src=fs.readFileSync(new URL('../dist/app.mjs',import.meta.url),'utf8');const fn=src.match(/function yesNoEffectName\(m\)\{[^\n]*?return Number\(m\.description\)===221\?look\(0\):''\}/);assert.ok(fn,'yesNoEffectName found');
 const M={SELECT_EFFECTYN:12};const yn=new Function('M','db','describeChainCandidate',fn[0]+';return yesNoEffectName')(M,db,describeChainCandidate);
 assert.equal(yn({type:12,code:32909498,description:221,location:4}),' · Banish their face-up card face-down');
 assert.equal(yn({type:12,code:94392192,description:221,location:4}),' · Banish 1 of their top cards face-down');
 assert.equal(yn({type:12,code:32909498,description:221,location:2}),'');
 assert.equal(yn({type:12,code:32909498,description:999,location:4}),'');
 assert.equal(yn({type:13,code:32909498,description:221,location:4}),'');
});
// M6 JOB E (12 Dec 2026, Claude): dot's "CONTENT - JOB E - priority effect labels.json" (pending Seto's fact check). Display only.
test('JOB E: Continuous Spells/Traps and Field Spells say "Activate <card>", never "no printed effect resolves yet"',()=>{for(const db of [raw(),tcg()]){
 const want={62089826:'Activate True Light',21639276:'Activate Kashtira Preparations',34298391:'Activate Mind Scan',13935001:'Activate Lunalight Serenade Dance',2606417:'Activate Reversal Box',7293697:'Activate Perfect Toon World',24010609:'Activate Multirole',24382602:'Activate Mausoleum of White',50005218:'Activate Area Zero',69540484:'Activate Kashtira Birth',2344618:'Activate Lunalight Masquerade'};
 for(const [code,label] of Object.entries(want)){const r=row(db,+code,0n,8);assert.equal(r.effectLabel,label,code);assert.ok(!/no printed effect/.test(r.effectLabel),code)}
 for(const l of Object.values(PLAIN_ACTIVATIONS))assert.ok(!/no printed effect/.test(l),l);}
});
test('JOB E: Toon World names its 1000 LP cost when activated from hand or the Spell & Trap Zone',()=>{for(const db of [raw(),tcg()]){
 assert.equal(PLAIN_ACTIVATIONS[15259703],undefined);
 assert.equal(row(db,15259703,0n,2).effectLabel,'Pay 1000 LP: activate Toon World');
 assert.equal(row(db,15259703,0n,8).effectLabel,'Pay 1000 LP: activate Toon World');}
});
test('JOB E: reviewed indexed names (Firewall Dragon, Number 75, Ecclesia, Mausoleum, Mind Scan, Kashtira) replace placeholders',()=>{for(const db of [raw(),tcg()]){
 const want=[[5043010,0,4,'Return targeted monsters to hand'],[5043010,1,4,'Summon a Cyberse from your hand'],[71166481,0,4,'Change their effect: both draw 1'],[71166481,1,4,'Attach this to another Number Xyz'],[60303688,0,2,'Summon Ecclesia from your hand'],[24382602,1,8,'Send a Normal Monster; boost ATK/DEF'],[24382602,2,16,'Search Burst Stream of Destruction'],[34298391,0,8,'Name a card: negate activated effects'],[21639276,0,8,'Summon a Kashtira: hand or banishment'],[13935001,0,8,'Give a Token; boost your Fusion'],[68304193,1,4,'Banish 1 from their Extra Deck face-down'],[94392192,1,4,'Banish 1 of their top cards face-down']];
 for(const [code,i,loc,label] of want){const r=row(db,code,sid(code,i),loc);assert.equal(r.effectLabel,label,code+':'+i);assert.equal(r.clauseStatus,'mapped',code+':'+i)}
 assert.equal(row(db,68304193,0n,4).effectLabel,'Banish 1 from their Extra Deck face-down');
 assert.equal(row(db,94392192,0n,4).effectLabel,'Banish 1 of their top cards face-down');}
});
test('JOB E: every TITLE_PATCHES clause is literal bundled text, titles fit 40, and other keys of a card are kept',async()=>{const db=raw();
 for(const [code,ks] of Object.entries(TITLE_PATCHES))for(const v of Object.values(ks)){assert.ok(db[code].desc.includes(v.clause),code);assert.ok(v.title.length<=40,code)}
 const {EFFECT_TITLES}=await import(new URL('../dist/effect-titles.mjs',import.meta.url));
 assert.equal(row(db,21639276,sid(21639276,1),8).effectLabel,EFFECT_TITLES[21639276][1].title); // Preparations' hand banish untouched
 assert.equal(row(db,42141493,0n,16).effectLabel,'End Phase: trim hand to their cards +6'); // 2100 Fuwalos zero title kept
});

test('dot RELAY-615: all 48 indexed labels show on their own description, bundled and TCG text',()=>{
 const IX=JSON.parse(fs.readFileSync('dist/tools/job-e-indexed-48.json')).replaceEffectTitlesByCodeAndKey;
 for(const [label,db] of [['bundled',raw()],['tcg',tcg()]]){const miss=[];let n=0;
  for(const [code,ks] of Object.entries(IX))for(const [k,v] of Object.entries(ks)){n++;
   const got=[2,4,8,16,32].map(loc=>row(db,Number(code),sid(code,k),loc).effectLabel);
   if(!got.includes(v.title))miss.push(code+':'+k+' '+got[1]+' want '+v.title)}
  assert.equal(n,48);assert.deepEqual(miss,[],label);
 }
});
