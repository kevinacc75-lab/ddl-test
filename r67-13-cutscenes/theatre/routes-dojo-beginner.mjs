// 4 Dec 2026: ChatGPT dot's RELAY-483/485 watch-first demos for the 10 beginner Dojo lessons, file as delivered. Claude re-ran all 11 on 5bbf513: 11/11 OK.
// Authored by ChatGPT - pending Seto/team fact check
// RELAY-483 Part C: demo translations of Beginner Dojo lessons 1–5.
// Exact fixtures from the approved course; these do not save or change a deck.
// All 5 replayed on the supplied c56b54b engine, including exact two-seat endpoints.
// Tablet rendering and Seto/team review are not checked.
const AZURE_PASS=['Sage with Eyes of Blue','Maiden of White','Blue-Eyes White Dragon','Effect Veiler','Infinite Impermanence'];
const W=['Fallen of the White Dragon','Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','The Fallen & The Virtuous'];

const lessons01to05 = [
{
 id:'dojo-beginner-01',deck:'branded',first:true,opponent:'blueeyes',title:'Dojo 1: Find your way around the field',
 hand:['Gold Sarcophagus','The Fallen & The Virtuous','Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit'],
 oppHand:[...AZURE_PASS],
 steps:[
  {caption:'Gold Sarcophagus banishes Mercourier face-up from your Main Deck.',picks:[{act:/^Activate · Gold Sarcophagus/},{cards:['Tri-Brigade Mercourier']}]},
  {caption:'Mercourier starts a new Chain and adds White Dragon from the Main Deck to your hand.',picks:[{act:/Mercourier/},{cards:['Fallen of the White Dragon']},{settle:true}]},
  {caption:'Set The Fallen & The Virtuous in an ordinary Spell and Trap Zone.',picks:[{act:/^Set · The Fallen & The Virtuous/},{act:/^Your Spell \/ Trap zone 1$/}]}
 ],
 expect:{monsters:[],spells:['The Fallen & The Virtuous'],grave:['Gold Sarcophagus'],banished:['Tri-Brigade Mercourier'],hand:['Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','Fallen of the White Dragon']}
},
{
 id:'dojo-beginner-02',deck:'branded',first:false,opponent:'blueeyes',title:'Dojo 2: Know what you can do this phase',
 hand:['The Fallen & The Virtuous','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','Fallen of the White Dragon','Nadir Servant','Aluber the Jester of Despia'],
 oppHand:['Infinite Impermanence','Sage with Eyes of Blue','Maiden of White','Blue-Eyes White Dragon','Effect Veiler'],
 steps:[
  {caption:'Azure sets a back-row card and ends Turn 1. You draw Aluber and advance to Main Phase 1.',picks:[{act:/^Set · Infinite Impermanence/,opp:true},{act:/^Your Spell \/ Trap zone 3$/,opp:true},{act:/^End turn/,opp:true},{idle:true}]},
  {caption:'Normal Summon Aluber in Attack Position and skip its optional search for this drill.',picks:[{act:/^Normal Summon · Aluber the Jester of Despia/},{yes:false}]},
  {caption:'Enter Battle Phase and attack directly with Aluber; their back-row card is not a monster.',picks:[{act:/^Enter Battle Phase/},{act:/^Attack · Aluber the Jester of Despia/}]},
  {caption:'Go to Main Phase 2 and Set The Fallen & The Virtuous.',picks:[{act:/^Enter Main Phase 2/},{act:/^Set · The Fallen & The Virtuous/},{act:/^Your Spell \/ Trap zone 1$/}]}
 ],
 expect:{monsters:['Aluber the Jester of Despia'],spells:['The Fallen & The Virtuous'],grave:[],hand:['Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','Fallen of the White Dragon','Nadir Servant']}
 // Extra checkpoint tested separately: LP 8000 / 6200 in learner order, T2 Main Phase 2.
},
{
 id:'dojo-beginner-03',deck:'branded',first:true,opponent:'blueeyes',title:'Dojo 3: Normal and Special Summons',
 hand:[...W],oppHand:[...AZURE_PASS],
 steps:[
  {caption:'Use White Dragon’s hand effect. Send Titaniklad as cost and Special Summon White Dragon.',picks:[{act:/· Fallen of the White Dragon/},{cards:['Titaniklad the Ash Dragon']}]},
  {caption:'On a new Chain, use White Dragon to Special Summon Incredible Ecclesia from the Deck.',picks:[{act:/Fallen of the White Dragon/},{cards:['Incredible Ecclesia, the Virtuous']}]},
  {caption:'Normal Summon Aluber. The two Special Summons did not spend it.',picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
  {caption:'Use Aluber’s separate summon effect to add Branded Fusion. Leave it in hand.',picks:[{act:/Aluber the Jester of Despia/},{cards:['Branded Fusion']},{settle:true}]}
 ],
 expect:{monsters:['Fallen of the White Dragon','Incredible Ecclesia, the Virtuous','Aluber the Jester of Despia'],spells:[],grave:['Titaniklad the Ash Dragon'],hand:['Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','The Fallen & The Virtuous','Branded Fusion']}
},
{
 id:'dojo-beginner-04',deck:'branded',first:false,opponent:'toon',title:'Dojo 4: Play the right kind of Spell or Trap',
 hand:['The Fallen & The Virtuous','The Fallen & The Virtuous','Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Nadir Servant','Ghost Ogre & Snow Rabbit'],
 oppHand:['Toon Kingdom','Toon Goblin Attack Force','Infinite Impermanence','Toon Bookmark','Toon Cyber Dragon','Toon Table of Contents','Toon Table of Contents','Toon Table of Contents','Toon Bookmark'],
 steps:[
  {caption:'Ink Riot activates Toon Kingdom in its Field Zone, banishes three top cards face-down, then Sets a Trap.',picks:[{act:/^Activate · Toon Kingdom/,opp:true},{act:/^Set · Infinite Impermanence/,opp:true},{act:/^Your Spell \/ Trap zone 3$/,opp:true},{act:/^End turn/,opp:true},{idle:true}]},
  {caption:'Use a Quick-Play Spell from hand on your turn. Send Rindbrumm as cost and destroy Toon Kingdom.',picks:[{act:/^Activate · The Fallen & The Virtuous/},{act:/^Destroy 1 face-up/},{cards:['Rindbrumm the Striking Dragon']},{cards:['Toon Kingdom']},{settle:true}]},
  {caption:'Set your other copy of The Fallen & The Virtuous. It cannot activate this turn.',picks:[{act:/^Set · The Fallen & The Virtuous/},{act:/^Your Spell \/ Trap zone 1$/}]},
  {caption:'End your turn. Ink Riot draws, then Normal Summons Toon Goblin Attack Force.',picks:[{act:/^End turn/},{act:/^Normal Summon · Toon Goblin Attack Force/,opp:true}]},
  {caption:'Now it is a later turn. Flip your Set Quick-Play, send Titaniklad as cost, and destroy their monster.',picks:[{act:/^(?:Activate|Chain) · The Fallen & The Virtuous/},{act:/^Destroy 1 face-up/},{cards:['Titaniklad the Ash Dragon']},{cards:['Toon Goblin Attack Force']},{settle:true}]}
 ],
 expect:{monsters:[],spells:[],grave:['Rindbrumm the Striking Dragon','Titaniklad the Ash Dragon','The Fallen & The Virtuous','The Fallen & The Virtuous'],hand:['Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Nadir Servant','Ghost Ogre & Snow Rabbit']}
},
{
 id:'dojo-beginner-05',deck:'branded',first:true,opponent:'blueeyes',title:'Dojo 5: Tell three kinds of monster effect apart',
 hand:[...W],oppHand:[...AZURE_PASS,'Primite Lordly Lode'],
 steps:[
  {caption:'Use White Dragon’s hand Ignition Effect in your open Main Phase, sending Rindbrumm as cost.',picks:[{act:/· Fallen of the White Dragon/},{cards:['Rindbrumm the Striking Dragon']}]},
  {caption:'Its successful Summon gives you a separate Trigger Effect. Bring out Incredible Ecclesia.',picks:[{act:/Fallen of the White Dragon/},{cards:['Incredible Ecclesia, the Virtuous']}]},
  {caption:'Pass with Ecclesia available. On Turn 2, Azure Normal Summons Sage and declines its search.',picks:[{act:/^End turn/},{act:/^Normal Summon · Sage with Eyes of Blue/,opp:true},{yes:false,opp:true}]},
  {caption:'Use Ecclesia’s Main Phase Quick Effect on their turn. Tribute her to summon original Albaz, then decline its separate Fusion trigger.',picks:[{act:/Incredible Ecclesia/},{cards:['Fallen of Albaz']},{yes:false}]}
 ],
 expect:{monsters:['Fallen of the White Dragon','Fallen of Albaz'],spells:[],grave:['Rindbrumm the Striking Dragon','Incredible Ecclesia, the Virtuous'],hand:['Aluber the Jester of Despia','Ash Blossom & Joyous Spring','Ghost Ogre & Snow Rabbit','The Fallen & The Virtuous']}
}
];

// Authored by ChatGPT - pending Seto/team fact check
// RELAY-483 Part C / source: beginner course, lessons 6–10. Lesson 10 has two demos.
// dojo-beginner-read-and-side setup: You sided in 3 Cosmic Cyclone and 2 Infinite Impermanence for this demo; the swap is temporary.
// dojo-beginner-capstone-first setup: First half of Lesson 10: set up an interruption and use it to stop their extension.
// dojo-beginner-capstone-second setup: Second half of Lesson 10: let their Dragon appear, then clear it with the least you need.
const lessons06to10 = [
{
id:"dojo-beginner-reverse-chain",
deck:"branded",
first:true,
opponent:"blueeyes",
title:"Lesson 6: Build a Chain, then read it backwards",
hand:["Branded Fusion", "Aluber the Jester of Despia", "Blazing Cartesia, the Virtuous", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous"],
oppHand:["Ash Blossom & Joyous Spring", "Sage with Eyes of Blue", "Maiden of White", "Blue-Eyes White Dragon", "Effect Veiler"],
steps:[
  {caption:"Activate Branded Fusion as Chain Link 1.", picks:[{act:/^Activate · Branded Fusion/}]},
  {caption:"Ash is Chain Link 2, so it resolves first.", picks:[{act:/^(?:Chain|Activate) · Ash Blossom & Joyous Spring/, opp:true}, {settle:true}]},
  {caption:"Normal Summon Aluber once the Chain has ended.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
  {caption:"Get another copy of The Fallen & The Virtuous for later.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["The Fallen & The Virtuous"], from:1}, {idle:true}]}
],
expect:{monsters:["Aluber the Jester of Despia"], hand:["Blazing Cartesia, the Virtuous", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous", "The Fallen & The Virtuous"], grave:["Branded Fusion"], spells:[]}
},
{
id:"dojo-beginner-first-fusion",
deck:"branded",
first:true,
opponent:"blueeyes",
title:"Lesson 7: Make your first Branded Fusion line",
hand:["Branded Fusion", "Aluber the Jester of Despia", "Blazing Cartesia, the Virtuous", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous"],
oppHand:["Sage with Eyes of Blue", "Maiden of White", "Blue-Eyes White Dragon", "Effect Veiler", "Infinite Impermanence"],
steps:[
  {caption:"Make Lubellion with the original Albaz and an Aluber from Deck.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of Albaz", "Aluber the Jester of Despia"], from:1}]},
  {caption:"Discard Ghost Ogre to activate Lubellion.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
  {caption:"Shuffle back Lubellion and Albaz to make Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon", "Fallen of Albaz"]}, {idle:true}]}
],
expect:{monsters:["Mirrorjade the Iceblade Dragon"], hand:["Aluber the Jester of Despia", "Blazing Cartesia, the Virtuous", "The Fallen & The Virtuous"], grave:["Branded Fusion", "Aluber the Jester of Despia", "Ghost Ogre & Snow Rabbit"], spells:[]}
},
{
id:"dojo-beginner-hold-ash",
deck:"branded",
first:false,
opponent:"blueeyes",
title:"Lesson 8: Spend a hand trap where it matters",
hand:["Ash Blossom & Joyous Spring", "Aluber the Jester of Despia", "Mulcharmy Fuwalos", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous"],
oppHand:["Sage with Eyes of Blue", "Roar of the Blue-Eyed Dragons", "Blue-Eyes White Dragon", "Maiden of White", "Infinite Impermanence"],
steps:[
  {caption:"Hold Ash while Sage adds Effect Veiler.", picks:[{act:/^Normal Summon · Sage with Eyes of Blue/, opp:true}, {act:/Sage with Eyes of Blue/, opp:true}, {cards:["Effect Veiler"], from:1, opp:true}]},
  {caption:"Chain Ash directly to Roar to stop the Deck summon.", picks:[{act:/^Activate · Roar of the Blue-Eyed Dragons/, opp:true}, {act:/^(?:Chain|Activate) · Ash Blossom & Joyous Spring/}, {settle:true}]}
],
expect:{monsters:[], hand:["Aluber the Jester of Despia", "Mulcharmy Fuwalos", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous"], grave:["Ash Blossom & Joyous Spring"], spells:[]}
},
{
id:"dojo-beginner-read-and-side",
deck:"branded",
first:true,
opponent:"kashtira",
title:"Lesson 9: Read the matchup before you side",
hand:["Cosmic Cyclone", "Infinite Impermanence", "Aluber the Jester of Despia", "Ash Blossom & Joyous Spring", "Blazing Cartesia, the Virtuous"],
oppHand:["Kashtira Birth", "Kashtira Unicorn", "Kashtira Fenrir", "Kashtira Riseheart", "Macro Cosmos", "Kashtira Ogre"],
steps:[
  {caption:"With five cards swapped each way, Set Cosmic Cyclone.", picks:[{act:/^Set · Cosmic Cyclone/}, {act:/(?:Spell|Trap)\s*(?:\/\s*Trap\s*)?(?:Zone|zone)\s*1\b/i}]},
  {caption:"Set Imperm for a different target and pass.", picks:[{act:/^Set · Infinite Impermanence/}, {act:/(?:Spell|Trap)\s*(?:\/\s*Trap\s*)?(?:Zone|zone)\s*3\b/i}, {act:/^End turn/}]},
  {caption:"Chain Cosmic to Birth and pay 1000 LP to banish it.", picks:[{act:/^Activate · Kashtira Birth/, opp:true}, {act:/^(?:Chain|Activate) · Cosmic Cyclone/}, {cards:["Kashtira Birth"], from:8}, {settle:true}]},
  {caption:"Let Unicorn land, then use Imperm on its search.", picks:[{act:/^Special Summon · Kashtira Unicorn/, opp:true}, {act:/^Activate · Kashtira Unicorn/, opp:true}, {act:/^(?:Chain|Activate) · Infinite Impermanence/}, {cards:["Kashtira Unicorn"], from:4}, {settle:true}]}
],
expect:{monsters:[], hand:["Aluber the Jester of Despia", "Ash Blossom & Joyous Spring", "Blazing Cartesia, the Virtuous"], grave:["Cosmic Cyclone", "Infinite Impermanence"], spells:[]},
side:{in:["Cosmic Cyclone", "Cosmic Cyclone", "Cosmic Cyclone", "Infinite Impermanence", "Infinite Impermanence"], out:["Mulcharmy Fuwalos", "Mulcharmy Fuwalos", "Mulcharmy Fuwalos", "Droll & Lock Bird", "Ghost Ogre & Snow Rabbit"]}
},
{
id:"dojo-beginner-capstone-first",
deck:"branded",
first:true,
opponent:"kashtira",
title:"Lesson 10: Interrupt going first",
hand:["Aluber the Jester of Despia", "Ash Blossom & Joyous Spring", "Ghost Ogre & Snow Rabbit", "The Fallen & The Virtuous", "Incredible Ecclesia, the Virtuous"],
oppHand:["Kashtira Unicorn", "Kashtira Fenrir", "Kashtira Riseheart", "Kashtira Birth", "Kashtira Ogre", "Macro Cosmos"],
steps:[
  {caption:"Normal Summon Aluber to start your first-turn setup.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
  {caption:"Find Branded Fusion, since you already hold an answer.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
  {caption:"Use White Dragon and a Deck Aluber to make Lubellion.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon", "Aluber the Jester of Despia"], from:1}]},
  {caption:"Discard Ghost Ogre and keep Ash for later.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
  {caption:"Shuffle back Lubellion and White Dragon to make Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon", "Fallen of the White Dragon"]}]},
  {caption:"Set The Fallen & The Virtuous, then pass.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {act:/^End turn/}]},
  {caption:"Let Unicorn search for Theosis so you can stop the Spell.", picks:[{act:/^Special Summon · Kashtira Unicorn/, opp:true}, {act:/^Activate · Kashtira Unicorn/, opp:true}, {cards:["Kashtiratheosis"], from:1, opp:true}]},
  {caption:"Banish Theosis’s target with Mirrorjade before the Spell resolves.", picks:[{act:/^Activate · Kashtiratheosis/, opp:true}, {cards:["Kashtira Unicorn"], from:4, opp:true}, {act:/^(?:Chain|Activate) · Mirrorjade the Iceblade Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Kashtira Unicorn"], from:4}, {settle:true}]}
],
expect:{monsters:["Aluber the Jester of Despia", "Mirrorjade the Iceblade Dragon"], hand:["Ash Blossom & Joyous Spring", "Incredible Ecclesia, the Virtuous"], grave:["Branded Fusion", "Aluber the Jester of Despia", "Ghost Ogre & Snow Rabbit", "Titaniklad the Ash Dragon"], spells:["The Fallen & The Virtuous"]}
},
{
id:"dojo-beginner-capstone-second",
deck:"branded",
first:false,
opponent:"blueeyes",
title:"Lesson 10: Break the board going second",
hand:["Fallen of Albaz", "Ghost Ogre & Snow Rabbit", "Ash Blossom & Joyous Spring", "Branded Fusion", "The Fallen & The Virtuous", "Fallen of the White Dragon"],
oppHand:["Roar of the Blue-Eyed Dragons", "Sage with Eyes of Blue", "Maiden of White", "Effect Veiler", "Infinite Impermanence"],
steps:[
  {caption:"Hold Ash in this drill and let Roar summon Blue-Eyes.", picks:[{act:/^Activate · Roar of the Blue-Eyed Dragons/, opp:true}, {cards:["Blue-Eyes White Dragon"], from:1, opp:true}]},
  {caption:"Draw White Dragon and keep the original Albaz ready.", picks:[{act:/^End turn/, opp:true}, {idle:true}]},
  {caption:"Normal Summon the original Fallen of Albaz.", picks:[{act:/^Normal Summon · Fallen of Albaz/}]},
  {caption:"Discard Ghost Ogre to activate Albaz.", picks:[{act:/Fallen of Albaz/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
  {caption:"Use their Blue-Eyes to make Titaniklad and keep Branded Fusion in hand.", picks:[{cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Blue-Eyes White Dragon"], from:4}, {idle:true}]}
],
expect:{monsters:["Titaniklad the Ash Dragon"], hand:["Ash Blossom & Joyous Spring", "Branded Fusion", "The Fallen & The Virtuous", "Fallen of the White Dragon"], grave:["Fallen of Albaz", "Ghost Ogre & Snow Rabbit"], spells:[]}
}
];

export default [...lessons01to05, ...lessons06to10];
