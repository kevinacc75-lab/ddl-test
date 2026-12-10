// Authored by ChatGPT - pending Seto/team fact check
export default [{
 id:'guided-04', title:'Your first Branded Fusion', deck:'branded', opponent:'blueeyes', first:true, guided:{end:{monsterFaceUp:'Mirrorjade the Iceblade Dragon',spellSet:'The Fallen & The Virtuous',damage:0}},
 hand:['Branded Fusion','Ghost Ogre & Snow Rabbit','The Fallen & The Virtuous','Ash Blossom & Joyous Spring','Nadir Servant'],
 oppHand:['Maiden of White','Blue-Eyes White Dragon','Primite Dragon Ether Beryl','Sage with Eyes of Blue','Primite Lordly Lode'],
 steps:[
  {caption:'Activate Branded Fusion. The lesson picks Lubellion from the Extra Deck.',picks:[{act:/^Activate · Branded Fusion/},{cards:['Lubellion the Searing Dragon'],from:64}],flow:'choice',choiceAt:{responseIndex:0,prompt:'SELECT_IDLECMD',match:{label:'Activate · Branded Fusion'}}},
  {caption:'Use original Albaz from your Deck. The lesson picks Aluber as the second material.',picks:[{act:/^Use · Fallen of Albaz$/},{cards:['Aluber the Jester of Despia'],from:1}],flow:'choice',choiceAt:{responseIndex:5,prompt:'SELECT_UNSELECT_CARD',match:{label:'Use · Fallen of Albaz'}}},
  {caption:'Use Lubellion’s effect. The lesson discards Ghost Ogre and recycles Albaz and Lubellion to summon Mirrorjade.',picks:[{act:/^(?:Activate|Chain) · Lubellion/},{cards:['Ghost Ogre & Snow Rabbit'],from:2},{cards:['Mirrorjade the Iceblade Dragon'],from:64},{cards:['Fallen of Albaz','Lubellion the Searing Dragon']}],flow:'choice',choiceAt:{responseIndex:9,prompt:'SELECT_EFFECTYN',match:{label:'Yes'}}},
  {caption:'Set The Fallen & The Virtuous for their turn.',picks:[{act:/^Set · The Fallen & The Virtuous$/},{act:/^Your Spell \/ Trap zone 1$/},{idle:true}],flow:'choice',choiceAt:{responseIndex:20,prompt:'SELECT_IDLECMD',match:{label:'Set · The Fallen & The Virtuous'}}}
 ],
 expect:{monsters:['Mirrorjade the Iceblade Dragon'],spells:['The Fallen & The Virtuous'],hand:['Ash Blossom & Joyous Spring','Nadir Servant'],grave:['Aluber the Jester of Despia','Branded Fusion','Ghost Ogre & Snow Rabbit'],banished:[]}
}];
