// Guided Duel lesson 1 (Claude, 5 Dec 2026). Route data from ChatGPT dot's Package 3 (guided-01, base 803914c) and
// RELAY-505, re-typed here by Claude as plain data (dot's package file is not loaded as code). Lessons 2-30 stay in dot's
// package until each one is built and checked. Route copy: authored by ChatGPT - pending Seto/team fact check.
// choiceAt.responseIndex = the zero-based engine response the learner makes (dot: 8, 12, 15, 19, 34, 38).
const step=(caption,picks,responseIndex,prompt,label)=>({caption,picks,flow:'choice',choiceAt:{responseIndex,prompt,match:{label}}});
export default [{
 id:'guided-01',title:'Follow the turn phases',deck:'branded',opponent:'blueeyes',first:false,
 hand:['The Fallen & The Virtuous','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','Fallen of the White Dragon','Nadir Servant','Aluber the Jester of Despia'],
 oppHand:['Sage with Eyes of Blue','Maiden of White','Blue-Eyes White Dragon','Effect Veiler','Infinite Impermanence'],
 steps:[
  step('Normal Summon Aluber the Jester of Despia.',[{act:/^Set · Infinite Impermanence/,opp:true},{act:/^Your Spell \/ Trap zone 3$/,opp:true},{act:/^End turn/,opp:true},{idle:true},{act:/^Normal Summon · Aluber the Jester of Despia/},{act:/^Your Monster zone 2$/}],8,'SELECT_IDLECMD','Normal Summon · Aluber the Jester of Despia'),
  step('Keep this turn simple; skip Aluber’s optional search.',[{yes:false},{idle:true}],12,'SELECT_EFFECTYN','No'),
  step('Enter the Battle Phase.',[{act:/^Enter Battle Phase/}],15,'SELECT_IDLECMD','Enter Battle Phase'),
  step('Attack directly with Aluber.',[{act:/^Attack · Aluber the Jester of Despia/}],19,'SELECT_BATTLECMD','Attack · Aluber the Jester of Despia'),
  step('Move to Main Phase 2.',[{act:/^Enter Main Phase 2/},{idle:true}],34,'SELECT_BATTLECMD','Enter Main Phase 2'),
  step('Set The Fallen & The Virtuous in your back row.',[{act:/^Set · The Fallen & The Virtuous/},{act:/^Your Spell \/ Trap zone 1$/},{idle:true}],38,'SELECT_IDLECMD','Set · The Fallen & The Virtuous')
 ],
 expect:{monsters:['Aluber the Jester of Despia'],spells:['The Fallen & The Virtuous'],grave:[],hand:['Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','Fallen of the White Dragon','Nadir Servant']}
}];
