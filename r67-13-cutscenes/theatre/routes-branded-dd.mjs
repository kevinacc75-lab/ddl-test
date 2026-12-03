// Combo Theatre: six more Ecclesia and the Dark Dragon lines (dot's RELAY-471 Part A, "CONTENT - Branded - New list - Dark Dragon
// six more Theatre specs.json", 3 Dec 23:45). Captions are dot's step captions word for word unless a comment says otherwise.
// Picks, stacking and expect: Claude, 4 Dec 03:15 (scheduled). Every route listed here plays to the end on the real engine
// (duel.mjs unchanged) in Node before it is listed. Engine notes: toon-quem - the engine gives no fast-effect window when they
// just pass in Main Phase, so the script has them enter the Battle Phase (their Toon can't attack the turn it is summoned) and
// F&V is used there, a separate window as the caption says; Quem's second effect (Dogma left the Extra Deck) is declined.
// primite-ecclesia - Dark Dragon revives the Incredible Ecclesia in the GY (from:16), not the Deck copy.
// recycle-mirrorjade - Fuwalos is not stacked as the turn-3 draw (Lubellion shuffles the Deck, so a stacked draw can't hold).
const WHITE=[{act:/· Fallen of the White Dragon/},{cards:['Titaniklad the Ash Dragon']}];
const WECC=[{act:/Fallen of the White Dragon/},{cards:['Incredible Ecclesia, the Virtuous']}];
const DD_SYN=[{act:/^Special Summon · Ecclesia and the Dark Dragon/},{cards:['Incredible Ecclesia, the Virtuous']},{cards:['Fallen of the White Dragon']}];
const TITAN_WHITE=[{act:/^End turn/},{act:/Titaniklad/},{cards:['Fallen of the White Dragon']},{act:/^Add the card/}];
const C={
 white:'Send Titaniklad to summon White Dragon.',
 wecc:'Use White Dragon\'s summon trigger to bring out Incredible Ecclesia.',
 syn:'Synchro Summon Ecclesia and the Dark Dragon with your two Level 4s.',
 titan:'In the End Phase, use Titaniklad to add your other White Dragon.',
 iecc:'Return Incredible Ecclesia to hand and finish the turn.'};
const OPEN=[{caption:C.white,picks:WHITE},{caption:C.wecc,picks:WECC},{caption:C.syn,picks:DD_SYN}];
export const DD_ROUTES=[
 {id:'enc-dark-dragon-set-fv',deck:'branded',first:true,title:'Dark Dragon plus a Set answer',
  hand:['Fallen of the White Dragon','Dogmatika Ecclesia, the Virtuous','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird'],
  steps:[...OPEN,
   {caption:'With Dark Dragon out, Special Summon Dogmatika Ecclesia from hand.',picks:[{act:/^(Activate|Special Summon) · Dogmatika Ecclesia/}]},
   {caption:'Use Dogmatika Ecclesia to add The Fallen & The Virtuous.',picks:[{act:/Dogmatika Ecclesia/},{cards:['The Fallen & The Virtuous']}]},
   {caption:'Set The Fallen & The Virtuous during your Main Phase.',picks:[{act:/^Set · The Fallen & The Virtuous/}]},
   {caption:C.titan,picks:TITAN_WHITE},
   {caption:'Return Incredible Ecclesia to hand and finish the turn.',picks:[{act:/Incredible Ecclesia/},{settle:true}]}],
  expect:{monsters:['Ecclesia and the Dark Dragon','Dogmatika Ecclesia, the Virtuous'],spells:['The Fallen & The Virtuous'],hand:['Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Fallen of the White Dragon','Incredible Ecclesia, the Virtuous'],grave:['Fallen of the White Dragon','Titaniklad the Ash Dragon']}},
 {id:'enc-dark-dragon-contact',deck:'branded',first:false,opponent:'blueeyes',title:'Going second: contact first, then Dark Dragon',
  hand:['Fallen of Albaz','Fallen of the White Dragon','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos'],
  oppHand:['Primite Lordly Lode','Primite Dragon Ether Beryl','Effect Veiler','Sage with Eyes of Blue','Dominus Purge'],
  skipped:'Setup: the opponent goes first, Normal Summons Primite Dragon Ether Beryl, uses it to Set Primite Lordly Lode from the Deck, and passes.',
  steps:[
   {caption:'Draw Fuwalos and Normal Summon original Albaz; skip its trigger.',picks:[{opp:true,act:/^Normal Summon · Primite Dragon Ether Beryl/},{opp:true,yes:true},{opp:true,cards:['Primite Lordly Lode']},{opp:true,act:/^End turn/},{act:/^Normal Summon · Fallen of Albaz/},{yes:false}]},
   {caption:'Use Alba-Lenatus\'s alternate summon to clear Ether Beryl.',picks:[{act:/^Special Summon · Alba-Lenatus/},{cards:['Fallen of Albaz','Primite Dragon Ether Beryl']}]},
   {caption:C.white,picks:WHITE},{caption:C.wecc,picks:WECC},{caption:C.syn,picks:DD_SYN},
   {caption:C.titan,picks:TITAN_WHITE},
   {caption:C.iecc,picks:[{act:/Incredible Ecclesia/},{settle:true}]}],
  expect:{monsters:['Alba-Lenatus the Abyss Dragon','Ecclesia and the Dark Dragon'],hand:['Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos','Fallen of the White Dragon','Incredible Ecclesia, the Virtuous'],grave:['Fallen of Albaz','Fallen of the White Dragon','Titaniklad the Ash Dragon']}},
 {id:'enc-dark-dragon-toon-quem',deck:'branded',first:true,opponent:'toonfriend',title:'Against Toons: choose Quem, then hit the Field Spell',
  hand:['Fallen of the White Dragon','The Fallen & The Virtuous','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird'],
  oppHand:['Toon World the Perfect World','Toon Page-Flip','Toon Bookmark','Ash Blossom & Joyous Spring','Toon Terror','Comic Cat'],
  steps:[...OPEN,
   {caption:'Set The Fallen & The Virtuous during your Main Phase.',picks:[{act:/^Set · The Fallen & The Virtuous/}]},
   {caption:'In the End Phase, take Dogmatika Ecclesia with Titaniklad.',picks:[{act:/^End turn/},{act:/Titaniklad/},{cards:['Dogmatika Ecclesia, the Virtuous']},{act:/^Add the card/}]},
   {caption:C.iecc,picks:[{act:/Incredible Ecclesia/},{settle:true}]},
   {caption:'Chain Dark Dragon to Toon Page-Flip and summon Guiding Quem.',picks:[{opp:true,act:/^Activate · Toon World the Perfect World/},{opp:true,act:/^Activate · Toon Page-Flip/},{act:/Ecclesia and the Dark Dragon/},{cards:['Guiding Quem, the Virtuous']},{opp:true,cards:['Toon Black Luster Soldier','Toon Dark Magician','Red-Eyes Toon Dragon']},{settle:true}]},
   {caption:'On a new Chain, send your second White Dragon with Quem.',picks:[{act:/Guiding Quem/},{cards:['Fallen of the White Dragon']},{settle:true}]},
   {caption:'In a separate window, use the Set Quick-Play to destroy Perfect Toon World.',picks:[{opp:true,act:/^Enter Battle Phase/},{act:/^(Activate|Chain) · The Fallen & The Virtuous/},{act:/^Destroy 1 face-up/},{cards:['The Dragon that Devours the Dogma']},{cards:['Toon World the Perfect World']},{settle:true},{yes:false}]},
   {caption:'In their End Phase, use Dogma to add another The Fallen & The Virtuous.',picks:[{act:/Devours the Dogma/},{cards:['The Fallen & The Virtuous']},{idle:true}]}],
  expect:{monsters:['Ecclesia and the Dark Dragon','Guiding Quem, the Virtuous'],hand:['Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Dogmatika Ecclesia, the Virtuous','Incredible Ecclesia, the Virtuous','The Fallen & The Virtuous'],grave:['Fallen of the White Dragon','Titaniklad the Ash Dragon','Fallen of the White Dragon','The Fallen & The Virtuous','The Dragon that Devours the Dogma']}},
 {id:'enc-dark-dragon-primite-ecclesia',deck:'branded',first:true,opponent:'blueeyes',title:'Against Primite: relay Ecclesia into Albaz',
  hand:['Fallen of the White Dragon','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos'],
  oppHand:['Primite Lordly Lode','Primite Dragon Ether Beryl','Effect Veiler','Sage with Eyes of Blue','Dominus Purge','Ghost Belle & Haunted Mansion'],
  steps:[...OPEN,
   {caption:C.titan,picks:TITAN_WHITE},
   {caption:'Leave Incredible Ecclesia in your Graveyard and pass.',picks:[{yes:false}]},
   {caption:'Chain Dark Dragon to Lordly Lode and revive Incredible Ecclesia.',picks:[{opp:true,act:/^Activate · Primite Lordly Lode/},{act:/Ecclesia and the Dark Dragon/},{cards:['Incredible Ecclesia, the Virtuous'],from:16},{opp:true,cards:['Primite Dragon Ether Beryl']},{settle:true}]},
   {caption:'When Beryl activates its Set effect, chain Incredible Ecclesia to summon original Albaz.',picks:[{opp:true,act:/^Normal Summon · Primite Dragon Ether Beryl/},{opp:true,yes:true},{act:/Incredible Ecclesia/},{cards:['Fallen of Albaz']},{opp:true,cards:['Primite Drillbeam']}]},
   {caption:'On a new Chain, use original Albaz and discard Ghost Ogre.',picks:[{act:/Fallen of Albaz/},{cards:['Ghost Ogre & Snow Rabbit']}]},
   {caption:'Fuse Albaz and their face-up Beryl into Alba-Lenatus.',picks:[{cards:['Alba-Lenatus the Abyss Dragon']},{cards:['Primite Dragon Ether Beryl']},{settle:true}]},
   {caption:'Let the temporarily banished Dark Dragon return in their End Phase.',picks:[{opp:true,act:/^End turn/},{idle:true}]}],
  expect:{monsters:['Ecclesia and the Dark Dragon','Alba-Lenatus the Abyss Dragon'],hand:['Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos','Fallen of the White Dragon'],grave:['Fallen of the White Dragon','Titaniklad the Ash Dragon','Incredible Ecclesia, the Virtuous','Fallen of Albaz','Ghost Ogre & Snow Rabbit']}},
 {id:'enc-dark-dragon-kashtira-xyz',deck:'branded',first:true,opponent:'kashtira',title:'Against Kashtira: wait for their Rank 7',
  hand:['Fallen of the White Dragon','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos'],
  oppHand:['Kashtira Unicorn','Kashtiratheosis','Kashtira Riseheart','Macro Cosmos','Waking the Dragon','Kashtira Birth'],
  steps:[...OPEN,
   {caption:C.titan,picks:TITAN_WHITE},
   {caption:C.iecc,picks:[{act:/Incredible Ecclesia/},{settle:true}]},
   {caption:'After their two Kashtiras become Shangri-Ira, use Dark Dragon to summon original Albaz.',picks:[{opp:true,act:/^Special Summon · Kashtira Unicorn/},{opp:true,act:/^Activate · Kashtiratheosis/},{opp:true,cards:['Kashtira Unicorn']},{opp:true,cards:['Kashtira Fenrir']},{opp:true,act:/^Special Summon · Kashtira Shangri-Ira/},{opp:true,cards:['Kashtira Unicorn','Kashtira Fenrir']},{act:/Ecclesia and the Dark Dragon/},{cards:['Fallen of Albaz']},{settle:true}]},
   {caption:'On a new Chain, use original Albaz and discard Ghost Ogre.',picks:[{act:/Fallen of Albaz/},{cards:['Ghost Ogre & Snow Rabbit']}]},
   {caption:'Fuse Albaz and their Shangri-Ira into Mirrorjade.',picks:[{cards:['Mirrorjade the Iceblade Dragon']},{cards:['Kashtira Shangri-Ira']},{settle:true}]},
   {caption:'Let the temporarily banished Dark Dragon return in their End Phase.',picks:[{opp:true,act:/^End turn/},{act:/^Chain · Ecclesia and the Dark Dragon/},{idle:true}]}],
  expect:{monsters:['Ecclesia and the Dark Dragon','Mirrorjade the Iceblade Dragon'],hand:['Ash Blossom & Joyous Spring','Droll & Lock Bird','Mulcharmy Fuwalos','Fallen of the White Dragon','Incredible Ecclesia, the Virtuous'],grave:['Fallen of the White Dragon','Titaniklad the Ash Dragon','Fallen of Albaz','Ghost Ogre & Snow Rabbit']}},
 {id:'enc-dark-dragon-recycle-mirrorjade',deck:'branded',first:true,opponent:'blueeyes',title:'Dark Dragon: recover a banished Mirrorjade',
  hand:['Aluber the Jester of Despia','The Fallen & The Virtuous','Ghost Ogre & Snow Rabbit','Ash Blossom & Joyous Spring','Droll & Lock Bird'],
  oppHand:['Primite Drillbeam','Primite Lordly Lode','Primite Dragon Ether Beryl','Effect Veiler','Dominus Purge','Maiden of White'],
  steps:[
   {caption:'Normal Summon Aluber and add Branded Fusion.',picks:[{act:/^Normal Summon · Aluber/},{yes:true},{cards:['Branded Fusion']}]},
   {caption:'Use a Deck White Dragon and a different Deck Aluber to make Lubellion.',picks:[{act:/^Activate · Branded Fusion/},{cards:['Lubellion the Searing Dragon']},{cards:['Fallen of the White Dragon','Aluber the Jester of Despia']}]},
   {caption:'Discard Ghost Ogre to recycle Lubellion and White Dragon into Mirrorjade.',picks:[{act:/^Activate · Lubellion/},{cards:['Ghost Ogre & Snow Rabbit']},{cards:['Mirrorjade the Iceblade Dragon']},{cards:['Fallen of the White Dragon','Lubellion the Searing Dragon']}]},
   {caption:'Set The Fallen & The Virtuous during your Main Phase.',picks:[{act:/^Set · The Fallen & The Virtuous/},{act:/^End turn/}]},
   {caption:'Let their Drillbeam banish Mirrorjade and decline its delayed wipe.',picks:[{opp:true,act:/^Activate · Primite Drillbeam/},{opp:true,cards:['Primite Lordly Lode']},{opp:true,cards:['Mirrorjade the Iceblade Dragon']},{yes:false}]},
   {caption:'After Lode summons Blue-Eyes, send Dark Dragon with the Set Quick-Play and destroy Lode.',picks:[{opp:true,act:/^Activate · Primite Lordly Lode/},{opp:true,cards:['Primite Dragon Ether Beryl']},{opp:true,act:/Primite Lordly Lode/},{opp:true,cards:['Blue-Eyes White Dragon']},{act:/^(Activate|Chain) · The Fallen & The Virtuous/},{act:/^Destroy 1 face-up/},{cards:['Ecclesia and the Dark Dragon']},{cards:['Primite Lordly Lode']},{settle:true}]},
   {caption:'On your next Main Phase, use Dark Dragon to target banished Mirrorjade and their Blue-Eyes.',picks:[{opp:true,act:/^End turn/},{idle:true},{act:/Ecclesia and the Dark Dragon/},{cards:['Mirrorjade the Iceblade Dragon']},{cards:['Blue-Eyes White Dragon']}]},
   {caption:'Return Dark Dragon and Mirrorjade to Extra and shuffle their Blue-Eyes back into Deck.',picks:[{settle:true}]}],
  expect:{monsters:['Aluber the Jester of Despia'],hand:['Ash Blossom & Joyous Spring','Droll & Lock Bird'],grave:['Aluber the Jester of Despia','Ghost Ogre & Snow Rabbit','Branded Fusion']}}].map(r=>({...r,group:'enc'}));
