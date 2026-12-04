// 4 Dec 2026: ChatGPT dot's RELAY-479/482 routes, file as delivered (Handover). Claude re-ran every default-exported route on c56b54b: all pass.
// Authored by ChatGPT - pending Seto/team fact check
// RELAY-479 B, Branded interruptions: 24/24 real replay engine endpoint checks, Node v24, c56b54b snapshot.
// RELAY-460a opponents; RELAY-469 Branded. Starting player has five; playing second may take a sixth scripted draw.
// Native prompt order used. See test log for exact learner zones/hand and opposing LP/field/hand observations.
// Source Monster/Spell zone numbers and optional battle positions may differ from the simulator's default choices.
// Four no-action End Phase stops use the final Main 1 checkpoint immediately after the last Set.
// The two test-only post-side Mourner routes need route.side support in the live app to become available.
// A successful replay is not publishing approval; Seto/team and actual preview rendering are not checked.

const interruptedEarly = [
  {
    id:"b477-aluber-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Ash stops Branded Fusion: take the End Phase route", hand:["Aluber the Jester of Despia","Nadir Servant","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Infinite Impermanence"],
    skipped:"First End Phase requires a phase gate; verify Titaniklad choose-summon then a new Quem Chain.",
    // Paper stop: 1 End, after Quem resolves; learner monsters Aluber the Jester of Despia (ATK), Guiding Quem, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Ghost Ogre & Snow Rabbit, Ash Blossom & Joyous Spring, Dogmatika Ecclesia, the Virtuous; GY Branded Fusion, Nadir Servant, Titaniklad the Ash Dragon, Fallen of Albaz; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Infinite Impermanence; opponent GY Ash Blossom & Joyous Spring; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/1. Engine replay **not checked**.
    steps:[
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Activate Branded Fusion.", picks:[{act:/Branded Fusion/}]},
      {caption:"Ash negates Branded Fusion.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Use Nadir to send Titaniklad and add Dogmatika Ecclesia.", picks:[{act:/Nadir Servant/}, {cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Dogmatika Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad summons Quem.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz from Deck.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Guiding Quem, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Dogmatika Ecclesia, the Virtuous"],"grave":["Branded Fusion","Nadir Servant","Titaniklad the Ash Dragon","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"b477-aluber-imperm", deck:"branded", first:true, opponent:"blueeyes",
    title:"Imperm on Aluber: switch to the White Dragon starter", hand:["Aluber the Jester of Despia","Fallen of the White Dragon","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring"],
    oppHand:["Infinite Impermanence","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Ash Blossom & Joyous Spring"],
    skipped:"Check White Dragon's exact hand/trigger labels and Titaniklad's add-mode ordering.",
    // Paper stop: 1 End, after Titaniklad resolves; learner monsters Aluber the Jester of Despia (ATK), Fallen of the White Dragon (ATK), Incredible Ecclesia, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Ghost Ogre & Snow Rabbit, Ash Blossom & Joyous Spring, Fallen of Albaz; GY Titaniklad the Ash Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Ash Blossom & Joyous Spring; opponent GY Infinite Impermanence; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/2. Engine replay **not checked**.
    steps:[
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Activate Aluber’s summon effect.", picks:[{act:/Aluber the Jester of Despia/}]},
      {caption:"Imperm stops Aluber’s search.", picks:[{act:/Infinite Impermanence/, opp:true}, {cards:["Aluber the Jester of Despia"], from:4, opp:true}]},
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad adds the original Albaz.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Fallen of the White Dragon","Incredible Ecclesia, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Fallen of Albaz"],"grave":["Titaniklad the Ash Dragon"],"banished":[]}
  },
  {
    id:"b477-kitt-droll", deck:"branded", first:true, opponent:"sky",
    title:"Droll cuts the search: use the F&V you already hold", hand:["Aluber the Jester of Despia","Springans Kitt","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring"],
    oppHand:["Droll & Lock Bird","Sky Striker Ace - Raye","Sky Striker Mobilize - Engage!","Sky Striker Mecha - Widow Anchor","Reinforcement of the Army"],
    skipped:"Verify post-search Droll window; freeze after Set if there is no open T1 End hold. Kitt remains in hand. T1 final frame is post-Set Main 1; the runner does not hold a no-action End Phase. Board and both hands match.",
    // Paper stop: 1 End, after setting back row; no more effects; learner monsters Aluber the Jester of Despia (ATK), Mirrorjade the Iceblade Dragon (ATK); Set The Fallen & The Virtuous; hand Springans Kitt, Ash Blossom & Joyous Spring; GY Ghost Ogre & Snow Rabbit, Branded Fusion, Aluber the Jester of Despia; returned to their Decks: Fallen of the White Dragon, Lubellion the Searing Dragon; nothing banished. Opponent hand Sky Striker Ace - Raye, Sky Striker Mobilize - Engage!, Sky Striker Mecha - Widow Anchor, Reinforcement of the Army; opponent GY Droll & Lock Bird; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/2. Engine replay **not checked**.
    steps:[
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Droll closes Deck-to-hand searches for this turn.", picks:[{act:/Droll & Lock Bird/, opp:true}]},
      {caption:"Make Lubellion with White Dragon and a Deck Aluber.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Aluber the Jester of Despia"], from:1}]},
      {caption:"Discard Ghost Ogre for Lubellion.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Shuffle back Lubellion and White Dragon for Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {idle:true}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon"],"spells":["The Fallen & The Virtuous"],"hand":["Springans Kitt","Ash Blossom & Joyous Spring"],"grave":["Ghost Ogre & Snow Rabbit","Branded Fusion","Aluber the Jester of Despia"],"banished":[]}
  },
  {
    id:"b477-kitt-veiler", deck:"branded", first:true, opponent:"blueeyes",
    title:"Veiler stops Kitt: close with Titaniklad", hand:["Aluber the Jester of Despia","Springans Kitt","Ghost Ogre & Snow Rabbit","Nadir Servant","Ash Blossom & Joyous Spring"],
    oppHand:["Effect Veiler","Sage with Eyes of Blue","Maiden of White","Ash Blossom & Joyous Spring","Infinite Impermanence"],
    skipped:"Verify Kitt's distinct hand Ignition and optional search; use Veiler only on the second Kitt activation.",
    // Paper stop: 1 End, after Quem loads Albaz; learner monsters Aluber the Jester of Despia (ATK), Mirrorjade the Iceblade Dragon (ATK), Springans Kitt (DEF), Guiding Quem, the Virtuous (DEF); Set none; hand Ash Blossom & Joyous Spring, Dogmatika Ecclesia, the Virtuous; GY Ghost Ogre & Snow Rabbit, Branded Fusion, Aluber the Jester of Despia, Titaniklad the Ash Dragon, Nadir Servant, Fallen of Albaz; returned to their Decks: Fallen of the White Dragon, Lubellion the Searing Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Ash Blossom & Joyous Spring, Infinite Impermanence; opponent GY Effect Veiler; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/4. Engine replay **not checked**.
    steps:[
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Make Lubellion with White Dragon and a Deck Aluber.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Aluber the Jester of Despia"], from:1}]},
      {caption:"Discard Ghost Ogre for Lubellion.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Shuffle back Lubellion and White Dragon for Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"Special Summon Springans Kitt after the Chain.", picks:[{act:/Springans Kitt/}]},
      {caption:"Use Kitt’s summon search.", picks:[{act:/Springans Kitt/}]},
      {caption:"Veiler stops Kitt’s search.", picks:[{act:/Effect Veiler/, opp:true}, {cards:["Springans Kitt"], from:4, opp:true}]},
      {caption:"Play Nadir after your Extra Deck summons.", picks:[{act:/Nadir Servant/}, {cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Dogmatika Ecclesia, the Virtuous"], from:1}]},
      {caption:"In the End Phase, Titaniklad summons Quem.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz from Deck.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon","Springans Kitt","Guiding Quem, the Virtuous"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Dogmatika Ecclesia, the Virtuous"],"grave":["Ghost Ogre & Snow Rabbit","Branded Fusion","Aluber the Jester of Despia","Titaniklad the Ash Dragon","Nadir Servant","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"b477-opening-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Ash stops Opening: keep the discard and Normal Summon", hand:["Branded Opening","Aluber the Jester of Despia","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","The Fallen & The Virtuous"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Infinite Impermanence"],
    skipped:"Check that no resolution-only discard/summon prompt is inserted before the Ash response. Freeze after the last playable Set. T1 final frame is post-Set Main 1; the runner does not hold a no-action End Phase. Board and both hands match.",
    // Paper stop: 1 End, after setting F&V; learner monsters Aluber the Jester of Despia (ATK), Mirrorjade the Iceblade Dragon (ATK); Set The Fallen & The Virtuous; hand Ash Blossom & Joyous Spring; GY Branded Opening, Branded Fusion, Ghost Ogre & Snow Rabbit, Aluber the Jester of Despia; returned to their Decks: Fallen of the White Dragon, Lubellion the Searing Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Infinite Impermanence; opponent GY Ash Blossom & Joyous Spring; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/2. Engine replay **not checked**.
    steps:[
      {caption:"Activate Branded Opening.", picks:[{act:/^Activate · Branded Opening/}]},
      {caption:"Ash stops Opening; keep the planned discard.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Make Lubellion with White Dragon and a Deck Aluber.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Aluber the Jester of Despia"], from:1}]},
      {caption:"Discard Ghost Ogre for Lubellion.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Shuffle back Lubellion and White Dragon for Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {idle:true}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring"],"grave":["Branded Opening","Branded Fusion","Ghost Ogre & Snow Rabbit","Aluber the Jester of Despia"],"banished":[]}
  },
  {
    id:"b477-opening-imperm", deck:"branded", first:true, opponent:"blueeyes",
    title:"Imperm hits Quem: keep original Albaz in Deck", hand:["Branded Opening","Aluber the Jester of Despia","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","The Fallen & The Virtuous"],
    oppHand:["Infinite Impermanence","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Ash Blossom & Joyous Spring"],
    skipped:"Check Branded Opening resolution choices, then Imperm on Quem before any send. Freeze after Set. T1 final frame is post-Set Main 1; the runner does not hold a no-action End Phase. Board and both hands match.",
    // Paper stop: 1 End, after setting F&V; learner monsters Guiding Quem, the Virtuous (DEF), Aluber the Jester of Despia (ATK), Mirrorjade the Iceblade Dragon (ATK); Set The Fallen & The Virtuous; hand empty; GY Branded Opening, Ash Blossom & Joyous Spring, Branded Fusion, Ghost Ogre & Snow Rabbit, Aluber the Jester of Despia; returned to their Decks: Fallen of the White Dragon, Lubellion the Searing Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Ash Blossom & Joyous Spring; opponent GY Infinite Impermanence; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/3. Engine replay **not checked**.
    steps:[
      {caption:"Opening discards Ash and summons Quem.", picks:[{act:/^Activate · Branded Opening/}, {cards:["Ash Blossom & Joyous Spring"], from:2}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Use Quem’s summon trigger.", picks:[{act:/Guiding Quem, the Virtuous/}]},
      {caption:"Imperm negates Quem’s send.", picks:[{act:/Infinite Impermanence/, opp:true}, {cards:["Guiding Quem, the Virtuous"], from:4, opp:true}]},
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Make Lubellion with White Dragon and a Deck Aluber.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Aluber the Jester of Despia"], from:1}]},
      {caption:"Discard Ghost Ogre for Lubellion.", picks:[{yes:false}, {act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Shuffle back Lubellion and White Dragon for Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {idle:true}]}
    ],
    expect:{"monsters":["Guiding Quem, the Virtuous","Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon"],"spells":["The Fallen & The Virtuous"],"hand":[],"grave":["Branded Opening","Ash Blossom & Joyous Spring","Branded Fusion","Ghost Ogre & Snow Rabbit","Aluber the Jester of Despia"],"banished":[]}
  },
  {
    id:"b477-white-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Ash stops the Ecclesia summon: spend the Normal Summon", hand:["Fallen of the White Dragon","Incredible Ecclesia, the Virtuous","Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Infinite Impermanence"],
    skipped:"Confirm White's two separate activation menus. Ash only answers its summon trigger.",
    // Paper stop: 1 End, after Titaniklad resolves; learner monsters Fallen of the White Dragon (ATK), Incredible Ecclesia, the Virtuous (ATK); Set The Fallen & The Virtuous; hand Ash Blossom & Joyous Spring, Ghost Ogre & Snow Rabbit, Fallen of Albaz; GY Titaniklad the Ash Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Infinite Impermanence; opponent GY Ash Blossom & Joyous Spring; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/1. Engine replay **not checked**.
    steps:[
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"Activate White Dragon’s separate summon trigger.", picks:[{act:/Fallen of the White Dragon/}]},
      {caption:"Ash stops the summon from Deck.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Normal Summon the Incredible Ecclesia you drew.", picks:[{act:/^Normal Summon · Incredible Ecclesia, the Virtuous/}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad adds the original Albaz.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon","Incredible Ecclesia, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Fallen of Albaz"],"grave":["Titaniklad the Ash Dragon"],"banished":[]}
  },
  {
    id:"b477-white-imperm", deck:"branded", first:true, opponent:"blueeyes",
    title:"Imperm stops Champions: bank Branded Fusion for next turn", hand:["Fallen of the White Dragon","Aluber the Jester of Despia","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring"],
    oppHand:["Infinite Impermanence","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Ash Blossom & Joyous Spring"],
    skipped:"Confirm Synchro chooser includes White and Incredible. Decline Incredible’s optional End Phase return to preserve source endpoint; the card text says ‘You can’.",
    // Paper stop: 1 End, after Titaniklad resolves; learner monsters The Three Champions of Swordsoul (ATK), Aluber the Jester of Despia (ATK); Set The Fallen & The Virtuous; hand Ghost Ogre & Snow Rabbit, Ash Blossom & Joyous Spring, Branded Fusion, Fallen of Albaz; GY Titaniklad the Ash Dragon, Fallen of the White Dragon, Incredible Ecclesia, the Virtuous; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Ash Blossom & Joyous Spring; opponent GY Infinite Impermanence; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/3. Engine replay **not checked**.
    steps:[
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Synchro Summon Three Champions.", picks:[{act:/^Special Summon · The Three Champions of Swordsoul/}, {cards:["Incredible Ecclesia, the Virtuous"], from:4}, {cards:["Fallen of the White Dragon"], from:4}]},
      {caption:"Activate the Champions search.", picks:[{act:/The Three Champions of Swordsoul/}]},
      {caption:"Imperm stops the Champions search.", picks:[{act:/Infinite Impermanence/, opp:true}, {cards:["The Three Champions of Swordsoul"], from:4, opp:true}]},
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad adds the original Albaz.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}]}
    ],
    expect:{"monsters":["The Three Champions of Swordsoul","Aluber the Jester of Despia"],"spells":["The Fallen & The Virtuous"],"hand":["Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Branded Fusion","Fallen of Albaz"],"grave":["Titaniklad the Ash Dragon","Fallen of the White Dragon","Incredible Ecclesia, the Virtuous"],"banished":[]}
  },
  {
    id:"b477-whitefull-veiler", deck:"branded", first:true, opponent:"blueeyes",
    title:"Veiler stops White Dragon: pivot into a Level 8 Fusion", hand:["Fallen of the White Dragon","Aluber the Jester of Despia","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring"],
    oppHand:["Effect Veiler","Sage with Eyes of Blue","Maiden of White","Ash Blossom & Joyous Spring","Infinite Impermanence"],
    skipped:"Preserve White already on field: Branded Fusion uses the second physical White Dragon from Deck. With multiple Albaz-named objects, check source filter.",
    // Paper stop: 1 End, after Quem sends original Albaz; learner monsters Fallen of the White Dragon (ATK), Aluber the Jester of Despia (ATK), Mirrorjade the Iceblade Dragon (ATK), Guiding Quem, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Ash Blossom & Joyous Spring; GY Titaniklad the Ash Dragon, Ghost Ogre & Snow Rabbit, Branded Fusion, Aluber the Jester of Despia, Fallen of Albaz; returned to their Decks: Fallen of the White Dragon, Lubellion the Searing Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Ash Blossom & Joyous Spring, Infinite Impermanence; opponent GY Effect Veiler; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 1/4. Engine replay **not checked**.
    steps:[
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"Start White Dragon’s on-summon effect.", picks:[{act:/Fallen of the White Dragon/}]},
      {caption:"Veiler negates the Ecclesia summon.", picks:[{act:/Effect Veiler/, opp:true}, {cards:["Fallen of the White Dragon"], from:4, opp:true}]},
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Make Lubellion with White Dragon and a Deck Aluber.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Aluber the Jester of Despia"], from:1}]},
      {caption:"Discard Ghost Ogre for Lubellion.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Shuffle back Lubellion and White Dragon for Mirrorjade.", picks:[{cards:["Mirrorjade the Iceblade Dragon"]}, {cards:["Lubellion the Searing Dragon"], from:4}, {cards:["Fallen of the White Dragon"], from:16}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad summons Quem.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz from Deck.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon","Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon","Guiding Quem, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring"],"grave":["Titaniklad the Ash Dragon","Ghost Ogre & Snow Rabbit","Branded Fusion","Aluber the Jester of Despia","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"b477-whitefull-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Ash cuts Granguignol’s send: keep the revival live", hand:["Fallen of the White Dragon","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous","Ash Blossom & Joyous Spring","Aluber the Jester of Despia"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Infinite Impermanence"],
    skipped:"Recheck player End order; take Cartesia's return, decline Incredible Ecclesia's optional return to match source.",
    // Paper stop: 1 End, after Quem loads Albaz and Cartesia returns; learner monsters Granguignol the Dusk Dragon (ATK), Guiding Quem, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Ghost Ogre & Snow Rabbit, Ash Blossom & Joyous Spring, Aluber the Jester of Despia, Blazing Cartesia, the Virtuous; GY Titaniklad the Ash Dragon, Fallen of the White Dragon, Incredible Ecclesia, the Virtuous, The Three Champions of Swordsoul, Fallen of Albaz; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Infinite Impermanence; opponent GY Ash Blossom & Joyous Spring; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 0/6. Engine replay **not checked**.
    steps:[
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Synchro Summon Three Champions.", picks:[{act:/^Special Summon · The Three Champions of Swordsoul/}, {cards:["Incredible Ecclesia, the Virtuous"], from:4}, {cards:["Fallen of the White Dragon"], from:4}]},
      {caption:"Three Champions adds Cartesia.", picks:[{act:/The Three Champions of Swordsoul/}, {cards:["Blazing Cartesia, the Virtuous"], from:1}]},
      {caption:"Special Summon Cartesia after the Chain.", picks:[{act:/Blazing Cartesia, the Virtuous/}]},
      {caption:"Use Cartesia and Three Champions to Fusion Summon Granguignol.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {cards:["Granguignol the Dusk Dragon"], from:64}, {cards:["Blazing Cartesia, the Virtuous","The Three Champions of Swordsoul"], from:4}]},
      {caption:"Activate Granguignol’s summon effect.", picks:[{act:/Granguignol the Dusk Dragon/}]},
      {caption:"Ash stops Granguignol’s send.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad summons Quem.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz from Deck.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]},
      {caption:"Bring Cartesia back in the End Phase.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {yes:false}]}
    ],
    expect:{"monsters":["Granguignol the Dusk Dragon","Guiding Quem, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Aluber the Jester of Despia","Blazing Cartesia, the Virtuous"],"grave":["Titaniklad the Ash Dragon","Fallen of the White Dragon","Incredible Ecclesia, the Virtuous","The Three Champions of Swordsoul","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"b477-spirits-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Ash stops High Spirits: both pieces stay unspent", hand:["Branded in High Spirits","Tri-Brigade Mercourier","Fallen of the White Dragon","Ash Blossom & Joyous Spring","The Fallen & The Virtuous"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Maiden of White","Effect Veiler","Infinite Impermanence"],
    skipped:"Confirm High Spirits has no engine cost prompt before Ash. Material reveal is on resolution.",
    // Paper stop: 1 End, after Titaniklad adds original Albaz; learner monsters Fallen of the White Dragon (ATK), Incredible Ecclesia, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Tri-Brigade Mercourier, Ash Blossom & Joyous Spring, Fallen of Albaz; GY Branded in High Spirits, Titaniklad the Ash Dragon; nothing banished. Opponent hand Sage with Eyes of Blue, Maiden of White, Effect Veiler, Infinite Impermanence; opponent GY Ash Blossom & Joyous Spring; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 0/2. Engine replay **not checked**.
    steps:[
      {caption:"Activate Branded in High Spirits.", picks:[{act:/^Activate · Branded in High Spirits/}]},
      {caption:"Ash stops High Spirits before it sends anything.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad adds the original Albaz.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon","Incredible Ecclesia, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Tri-Brigade Mercourier","Ash Blossom & Joyous Spring","Fallen of Albaz"],"grave":["Branded in High Spirits","Titaniklad the Ash Dragon"],"banished":[]}
  },
  {
    id:"b477-spirits-droll", deck:"branded", first:true, opponent:"sky",
    title:"Droll after the add: summon from Deck instead", hand:["Branded in High Spirits","Tri-Brigade Mercourier","Ash Blossom & Joyous Spring","Aluber the Jester of Despia","The Fallen & The Virtuous"],
    oppHand:["Droll & Lock Bird","Sky Striker Ace - Raye","Sky Striker Mobilize - Engage!","Sky Striker Mecha - Widow Anchor","Reinforcement of the Army"],
    skipped:"Check optional discard picker after Rindbrumm: the revealed Mercourier is the only legal discard if the engine makes this explicit. Droll in the post-add window.",
    // Paper stop: 1 End, after Quem sends original Albaz; learner monsters Fallen of the White Dragon (ATK), Incredible Ecclesia, the Virtuous (DEF), Guiding Quem, the Virtuous (DEF); Set The Fallen & The Virtuous; hand Ash Blossom & Joyous Spring, Aluber the Jester of Despia; GY Branded in High Spirits, Tri-Brigade Mercourier, Rindbrumm the Striking Dragon, Titaniklad the Ash Dragon, Fallen of Albaz; nothing banished. Opponent hand Sky Striker Ace - Raye, Sky Striker Mobilize - Engage!, Sky Striker Mecha - Widow Anchor, Reinforcement of the Army; opponent GY Droll & Lock Bird; no opponent field or banished cards. Both 8000 LP. Learner Normal/Special summons: 0/3. Engine replay **not checked**.
    steps:[
      {caption:"High Spirits turns Mercourier into White Dragon.", picks:[{act:/^Activate · Branded in High Spirits/}, {cards:["Tri-Brigade Mercourier"], from:2}, {cards:["Rindbrumm the Striking Dragon"], from:64}, {yes:true}, {cards:["Fallen of the White Dragon"], from:1}]},
      {caption:"Droll blocks further additions from Deck.", picks:[{act:/Droll & Lock Bird/, opp:true}]},
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set The Fallen & The Virtuous.", picks:[{act:/^Set · The Fallen & The Virtuous/}]},
      {caption:"In the End Phase, Titaniklad summons Quem.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz from Deck.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon","Incredible Ecclesia, the Virtuous","Guiding Quem, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring","Aluber the Jester of Despia"],"grave":["Branded in High Spirits","Tri-Brigade Mercourier","Rindbrumm the Striking Dragon","Titaniklad the Ash Dragon","Fallen of Albaz"],"banished":[]}
  }
];

const interruptedLate = [
  {
    id:"int-gold-sarc-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Nudge Ash onto Mercourier", hand:["Gold Sarcophagus","Aluber the Jester of Despia","Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Branded in White"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Primite Lordly Lode","Maiden of White","Blue-Eyes White Dragon"],
    skipped:"No exact zone-placement selector documented; ensure the separate original Albaz is DARK material and the recycled copy is White.",
    // Paper stop: T1 Main 1. Branded M2 Aluber, M3 Mirrorjade; hand Ash, Branded in White; GY Gold, Branded Fusion, Ogre, original Albaz; Mercourier face-up banished. Opponent no field; GY Ash; hand Sage, Lode, Maiden, Blue-Eyes. Mercourier's delayed Gold return is not shown. No simultaneous trigger reversal. LP unchanged.
    steps:[
      {caption:"Gold Sarcophagus banishes Mercourier.", picks:[{act:/Gold Sarcophagus/}, {cards:["Tri-Brigade Mercourier"], from:1}]},
      {caption:"Try to add White Dragon with Mercourier.", picks:[{act:/Tri-Brigade Mercourier/}]},
      {caption:"Ash stops the search, not the banish.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Normal Summon the Aluber you held.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber finds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Make Lubellion with two different Albaz-name cards.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Fallen of Albaz"], from:1}]},
      {caption:"Discard Ogre and make Mirrorjade.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}, {idle:true}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Branded in White"],"grave":["Gold Sarcophagus","Branded Fusion","Ghost Ogre & Snow Rabbit","Fallen of Albaz"],"banished":["Tri-Brigade Mercourier"]}
  },
  {
    id:"int-gold-sarc-droll", deck:"branded", first:true, opponent:"hero",
    title:"Summon instead of searching under Droll", hand:["Gold Sarcophagus","Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Branded in White","Nadir Servant"],
    oppHand:["Droll & Lock Bird","Elemental HERO Stratos","Vision HERO Faris","A Hero Lives","Mask Change"],
    skipped:"Official Incredible Ecclesia return is optional, not mandatory. Accept it for the intended endpoint. Separate End effects may resolve in either legal order. Ecclesia's own card text reads ‘You can’; choose to take the return, not a mandatory effect.",
    // Paper stop: T1 End. Branded M3 Dark Dragon and M4 Quem; hand Ash, Ogre, Branded in White, Nadir, Incredible Ecclesia; GY Gold, Titaniklad, White Dragon, original Albaz; Mercourier face-up banished. Opponent no field, Droll in GY; hand Stratos, Faris, A Hero Lives, Mask Change. LP unchanged. If engine presents the Incredible Ecclesia return before Titaniklad in the End Phase, that's fine; don't put a new GY trigger into Quem's Chain incorrectly.
    steps:[
      {caption:"Banish Mercourier with Gold Sarcophagus.", picks:[{act:/Gold Sarcophagus/}, {cards:["Tri-Brigade Mercourier"], from:1}]},
      {caption:"Mercourier adds White Dragon.", picks:[{act:/Tri-Brigade Mercourier/}, {cards:["Fallen of the White Dragon"], from:1}]},
      {caption:"Droll shuts off any more Deck adds this turn.", picks:[{act:/Droll & Lock Bird/, opp:true}]},
      {caption:"Send Titaniklad to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Synchro Summon Ecclesia and the Dark Dragon.", picks:[{act:/^Special Summon · Ecclesia and the Dark Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:4}, {cards:["Fallen of the White Dragon"], from:4}]},
      {caption:"Summon Quem with Titaniklad instead of adding a card.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Guiding Quem, the Virtuous"], from:1}, {act:/^Special Summon/}]},
      {caption:"Quem sends the original Albaz for next turn.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}, {act:/Incredible Ecclesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":["Ecclesia and the Dark Dragon","Guiding Quem, the Virtuous"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Branded in White","Nadir Servant","Incredible Ecclesia, the Virtuous"],"grave":["Gold Sarcophagus","Titaniklad the Ash Dragon","Fallen of the White Dragon","Fallen of Albaz"],"banished":["Tri-Brigade Mercourier"]}
  },
  {
    id:"int-nadir-close-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"No resolved lock, so pivot", hand:["Nadir Servant","Aluber the Jester of Despia","Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","The Fallen & The Virtuous"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Primite Lordly Lode","Maiden of White","Blue-Eyes White Dragon"],
    skipped:"Ash prevents any Extra send/add and leaves the Extra Deck open. Do not choose Nadir material before response.",
    // Paper stop: T1 Main 1. Branded M2 Aluber, M3 Mirrorjade; S2 Set F&V, hand Ash; GY Nadir, Branded Fusion, Ogre, original Albaz. Opponent no field; GY Ash; hand Sage, Lode, Maiden, Blue-Eyes. LP unchanged. No simultaneous trigger reversal. No second Nadir activation that turn: Ash negated its effect, not its Spell activation.
    steps:[
      {caption:"Offer Nadir with a second starter in hand.", picks:[{act:/Nadir Servant/}]},
      {caption:"Ash stops the send, the add and the lock.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Normal Summon Aluber while the Extra Deck is still open.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Aluber adds Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Send White Dragon and the original Albaz to make Lubellion.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Fallen of Albaz"], from:1}]},
      {caption:"Discard Ogre and turn Lubellion into Mirrorjade.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"Set the Quick-Play for their turn.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {idle:true}]}
    ],
    expect:{"monsters":["Aluber the Jester of Despia","Mirrorjade the Iceblade Dragon"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring"],"grave":["Nadir Servant","Branded Fusion","Ghost Ogre & Snow Rabbit","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"int-nadir-close-droll", deck:"branded", first:true, opponent:"hero",
    title:"Keep the follow-up live", hand:["Nadir Servant","The Fallen & The Virtuous","Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Branded in White"],
    oppHand:["Droll & Lock Bird","Elemental HERO Stratos","Vision HERO Faris","A Hero Lives","Mask Change"],
    skipped:"Do not activate Alba-Lenatus under Droll. Last input is the Set; exact zero-input End hold is not documented. T1 final frame is post-Set Main 1; the runner does not hold a no-action End Phase. Board and both hands match.",
    // Paper stop: T1 End. Branded M2 Quem; S2 Set F&V; hand Ash, Ogre, Branded in White; GY Nadir, Alba-Lenatus, original Albaz. Opponent no field; GY Droll; hand Stratos, Faris, A Hero Lives, Mask Change. LP unchanged. No simultaneous trigger reversal. Quem is not an “Ecclesia” monster; the Set Spell is live for removal, not automatically for revival.
    steps:[
      {caption:"Nadir sends Alba-Lenatus and adds Quem.", picks:[{act:/Nadir Servant/}, {cards:["Alba-Lenatus the Abyss Dragon"], from:64}, {cards:["Guiding Quem, the Virtuous"], from:1}]},
      {caption:"Droll blocks later adds from the Deck.", picks:[{act:/Droll & Lock Bird/, opp:true}]},
      {caption:"Normal Summon Quem.", picks:[{act:/^Normal Summon · Guiding Quem, the Virtuous/}]},
      {caption:"Quem puts original Albaz in the GY.", picks:[{act:/Guiding Quem, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]},
      {caption:"Set The Fallen & The Virtuous for the next turn.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {idle:true}]}
    ],
    expect:{"monsters":["Guiding Quem, the Virtuous"],"spells":["The Fallen & The Virtuous"],"hand":["Ash Blossom & Joyous Spring","Ghost Ogre & Snow Rabbit","Branded in White"],"grave":["Nadir Servant","Alba-Lenatus the Abyss Dragon","Fallen of Albaz"],"banished":[]}
  },
  {
    id:"int-ecclesia-albaz-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"Keep Sage and shift the Albaz summon to End Phase", hand:["Incredible Ecclesia, the Virtuous","The Fallen & The Virtuous","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Droll & Lock Bird"],
    oppHand:["Sage with Eyes of Blue","Ash Blossom & Joyous Spring","Primite Lordly Lode","Maiden of White","Effect Veiler","Ghost Belle & Haunted Mansion"],
    skipped:"Azure T2 draw Ghost Belle & Haunted Mansion.  Verify Sage CL1 / Ecclesia CL2 / Ash CL3; accept Ecclesia's optional GY return. Expect the first legal opponent End Phase pause. Ecclesia's own card text reads ‘You can’; choose to take the return, not a mandatory effect.",
    // Paper stop: T2 End. Branded M3 Albion the Sanctifire Dragon, hand Ash, Droll, Incredible Ecclesia; GY original Albaz, Titaniklad, F&V, Ogre. Opponent no field; GY Ash, Lode, Sage; hand Maiden, two Veiler, Belle. LP unchanged. T2 is Azure's own turn, so Azure's Veiler cannot target learner Albaz at this point. Titaniklad and Ecclesia are independent End Phase effects.
    steps:[
      {caption:"Normal Summon Incredible Ecclesia.", picks:[{act:/^Normal Summon · Incredible Ecclesia, the Virtuous/}]},
      {caption:"Set F&V, then keep it for their turn.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {act:/^End turn/}, {act:/^Normal Summon · Sage with Eyes of Blue/, opp:true}, {act:/Sage with Eyes of Blue/, opp:true}]},
      {caption:"Tribute Ecclesia in response to Sage.", picks:[{act:/Incredible Ecclesia, the Virtuous/}]},
      {caption:"Ash stops your Deck summon; Sage still searches.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}, {cards:["Effect Veiler"], from:1, opp:true}]},
      {caption:"Send Titaniklad and destroy Lordly Lode as it activates.", picks:[{act:/Primite Lordly Lode/, opp:true}, {act:/The Fallen & The Virtuous/}, {act:/^Destroy 1 face-up/}, {cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Primite Lordly Lode"], from:8}]},
      {caption:"Titaniklad summons the original Albaz in the End Phase.", picks:[{act:/^End turn/, opp:true}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Special Summon/}]},
      {caption:"Discard Ogre and use their Sage to make Sanctifire.", picks:[{act:/Fallen of Albaz/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Albion the Sanctifire Dragon"], from:64}, {cards:["Sage with Eyes of Blue"], from:4}, {act:/Incredible Ecclesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":["Albion the Sanctifire Dragon"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Droll & Lock Bird","Incredible Ecclesia, the Virtuous"],"grave":["Fallen of Albaz","Titaniklad the Ash Dragon","The Fallen & The Virtuous","Ghost Ogre & Snow Rabbit"],"banished":[]}
  },
  {
    id:"int-ecclesia-albaz-ogre", deck:"branded", first:true, opponent:"branded",
    title:"Their Ogre destroys Albaz, so trade for follow-up", hand:["Incredible Ecclesia, the Virtuous","The Fallen & The Virtuous","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Droll & Lock Bird"],
    oppHand:["Dogmatika Ecclesia, the Virtuous","Ghost Ogre & Snow Rabbit","Branded Fusion","Nadir Servant","Fallen of the White Dragon","Ash Blossom & Joyous Spring"],
    skipped:"Opponent Branded T2 draw Ash Blossom & Joyous Spring.  Resolve exact Ghost Ogre response, then use F&V in an open fast-effect window. Accept optional Ecclesia GY return. Ecclesia's own card text reads ‘You can’; choose to take the return, not a mandatory effect.",
    // Paper stop: T2 End. Branded field empty; hand Ash, Droll, new F&V, Incredible Ecclesia; GY original Albaz, spent F&V, Ghost Ogre, Dogma. Opponent no field; GY Ghost Ogre and Dogmatika Ecclesia; hand Branded Fusion, Nadir, White Dragon, Ash. LP unchanged. No new Albaz trigger this turn: its once-per-turn use was already spent, although Ogre was not a negate. No other simultaneous Trigger Chain.
    steps:[
      {caption:"Normal Summon Incredible Ecclesia.", picks:[{act:/^Normal Summon · Incredible Ecclesia, the Virtuous/}]},
      {caption:"Set F&V before passing.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {act:/^End turn/}, {act:/^Normal Summon · Dogmatika Ecclesia, the Virtuous/, opp:true}, {yes:false, opp:true}]},
      {caption:"Trade Incredible Ecclesia for original Albaz.", picks:[{act:/Incredible Ecclesia, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]},
      {caption:"Discard Ogre for Albaz's summon effect.", picks:[{act:/Fallen of Albaz/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Their Ogre destroys Albaz before he can fuse.", picks:[{act:/Ghost Ogre & Snow Rabbit/, opp:true}, {settle:true}]},
      {caption:"Use F&V to remove their Ecclesia and load Dogma.", picks:[{act:/The Fallen & The Virtuous/}, {act:/^Destroy 1 face-up/}, {cards:["The Dragon that Devours the Dogma"], from:64}, {cards:["Dogmatika Ecclesia, the Virtuous"], from:4}]},
      {caption:"Dogma finds another F&V at End Phase.", picks:[{act:/^End turn/, opp:true}, {act:/The Dragon that Devours the Dogma/}, {cards:["The Fallen & The Virtuous"], from:1}, {act:/Incredible Ecclesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":[],"spells":[],"hand":["Ash Blossom & Joyous Spring","Droll & Lock Bird","The Fallen & The Virtuous","Incredible Ecclesia, the Virtuous"],"grave":["Fallen of Albaz","The Fallen & The Virtuous","Ghost Ogre & Snow Rabbit","The Dragon that Devours the Dogma"],"banished":[]}
  },
  {
    id:"int-albaz-eats-veiler", deck:"branded", first:false, opponent:"blueeyes",
    title:"Super Poly turns an Albaz negate into the same Fusion", hand:["Fallen of Albaz","Branded in White","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Super Polymerization","Droll & Lock Bird"],
    oppHand:["Primite Dragon Ether Beryl","Effect Veiler","Primite Lordly Lode","Dominus Purge","Maiden of White"],
    skipped:"Branded T2 draw Droll & Lock Bird. Script opponent Beryl setup before learner Normal Summon; confirm harness first:false starts opponent Turn 1 instead of skipping it. End Phase Set position S2 not documented.",
    // Paper stop: T2 End. Branded M3 Alba-Lenatus (Fusion Summoned); S2 Set Branded in White; hand Ash and Droll; GY Albaz, Ogre, Super Poly. Opponent no field; GY Veiler and Beryl; hand Lode, Dominus Purge, Maiden. LP unchanged. No simultaneous triggers. The Fusion condition for the Set is not “Albaz resolved”; it is that Branded in White was sent to activate Albaz this turn.
    steps:[
      {caption:"Normal Summon the original Albaz against Ether Beryl.", picks:[{act:/^Normal Summon · Primite Dragon Ether Beryl/, opp:true}, {yes:false, opp:true}, {act:/^End turn/, opp:true}, {act:/^Normal Summon · Fallen of Albaz/}]},
      {caption:"Discard Branded in White for Albaz.", picks:[{act:/Fallen of Albaz/}, {cards:["Branded in White"], from:2}]},
      {caption:"Veiler stops Albaz from fusing.", picks:[{act:/Effect Veiler/, opp:true}, {cards:["Fallen of Albaz"], from:4, opp:true}, {settle:true}]},
      {caption:"Use Super Poly to fuse those same two monsters.", picks:[{act:/Super Polymerization/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Alba-Lenatus the Abyss Dragon"], from:64}, {cards:["Fallen of Albaz","Primite Dragon Ether Beryl"], from:4}]},
      {caption:"Set the Branded in White you paid earlier.", picks:[{act:/^End turn/}, {act:/Branded in White/}, {settle:true}]}
    ],
    expect:{"monsters":["Alba-Lenatus the Abyss Dragon"],"spells":["Branded in White"],"hand":["Ash Blossom & Joyous Spring","Droll & Lock Bird"],"grave":["Fallen of Albaz","Ghost Ogre & Snow Rabbit","Super Polymerization"],"banished":[]}
  },
  {
    id:"int-albaz-eats-imperm", deck:"branded", first:false, opponent:"blueeyes",
    title:"Use the contact procedure after Imperm", hand:["Fallen of Albaz","Branded in White","Ghost Ogre & Snow Rabbit","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Droll & Lock Bird"],
    oppHand:["Primite Dragon Ether Beryl","Infinite Impermanence","Primite Lordly Lode","Dominus Purge","Maiden of White"],
    skipped:"Branded T2 draw Droll & Lock Bird. Test first:false setup, prior Set Imperm and alternate summon selector. End Phase Branded in White Set S1 not a documented pick.",
    // Paper stop: T2 End. Branded M3 Alba-Lenatus, properly Special Summoned but not Fusion Summoned; S1 Set Branded in White; hand 2 Ogre, Ash and Droll; GY Albaz. Opponent no field; GY Imperm and Beryl; hand Lode, Dominus Purge, Maiden. LP unchanged. No simultaneous triggers. Engine selection of alternate summon: not checked.
    steps:[
      {caption:"Normal Summon original Albaz.", picks:[{act:/^Normal Summon · Primite Dragon Ether Beryl/, opp:true}, {yes:false, opp:true}, {act:/^Set · Infinite Impermanence/, opp:true}, {act:/^End turn/, opp:true}, {act:/^Normal Summon · Fallen of Albaz/}]},
      {caption:"Discard Branded in White for Albaz.", picks:[{act:/Fallen of Albaz/}, {cards:["Branded in White"], from:2}]},
      {caption:"Imperm negates Albaz's effect.", picks:[{act:/Infinite Impermanence/, opp:true}, {cards:["Fallen of Albaz"], from:4, opp:true}]},
      {caption:"Contact Summon Alba-Lenatus without using Albaz's effect.", picks:[{act:/^Special Summon · Alba-Lenatus the Abyss Dragon/}, {cards:["Fallen of Albaz","Primite Dragon Ether Beryl"], from:4}]},
      {caption:"Set Branded in White in the End Phase.", picks:[{act:/^End turn/}, {act:/Branded in White/}, {settle:true}]}
    ],
    expect:{"monsters":["Alba-Lenatus the Abyss Dragon"],"spells":["Branded in White"],"hand":["Ghost Ogre & Snow Rabbit","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Droll & Lock Bird"],"grave":["Fallen of Albaz"],"banished":[]}
  },
  {
    id:"int-aluber-cartesia-imperm", deck:"branded", first:true, opponent:"blueeyes",
    title:"Keep the true starter in hand", hand:["Aluber the Jester of Despia","Blazing Cartesia, the Virtuous","Branded Fusion","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring"],
    oppHand:["Infinite Impermanence","Sage with Eyes of Blue","Maiden of White","Primite Lordly Lode","Blue-Eyes White Dragon","Ghost Belle & Haunted Mansion"],
    skipped:"Azure T2 draw Ghost Belle & Haunted Mansion. Verify priority pass in the opponent Main Phase; independent End catches may be offered in reverse order. Granguignol send chooses Extra Deck Titaniklad, not a Deck add.",
    // Paper stop: T2 End. Branded M2 Granguignol and M3 Mirrorjade; hand Ash, White Dragon, Cartesia; GY Branded Fusion, original Albaz, Ogre, Aluber, Titaniklad. Opponent field empty; GY Imperm; hand Sage, Maiden, Lode, Blue-Eyes, Belle. LP unchanged. End Phase steps 9–10 can legally resolve in reverse order; don't claim a simultaneous trigger Chain.
    steps:[
      {caption:"Normal Summon Aluber with Branded Fusion already held.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Try to search for The Fallen & The Virtuous.", picks:[{act:/Aluber the Jester of Despia/}]},
      {caption:"Imperm stops Aluber's search.", picks:[{act:/Infinite Impermanence/, opp:true}, {cards:["Aluber the Jester of Despia"], from:4, opp:true}]},
      {caption:"Use the Branded Fusion already in hand.", picks:[{act:/^Activate · Branded Fusion/}, {cards:["Lubellion the Searing Dragon"], from:64}, {cards:["Fallen of the White Dragon","Fallen of Albaz"], from:1}]},
      {caption:"Discard Ogre and make Mirrorjade without shuffling away original Albaz.", picks:[{act:/Lubellion the Searing Dragon/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Mirrorjade the Iceblade Dragon"], from:64}, {cards:["Lubellion the Searing Dragon","Fallen of the White Dragon"]}]},
      {caption:"With the Chain finished, Special Summon Cartesia.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {act:/^End turn/}]},
      {caption:"Fuse Cartesia and Aluber on their turn.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {cards:["Granguignol the Dusk Dragon"], from:64}, {cards:["Blazing Cartesia, the Virtuous","Aluber the Jester of Despia"], from:4}]},
      {caption:"Send Titaniklad with Granguignol.", picks:[{act:/Granguignol the Dusk Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"Titaniklad adds White Dragon at End Phase.", picks:[{act:/^End turn/, opp:true}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of the White Dragon"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}]},
      {caption:"Cartesia returns to hand.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":["Granguignol the Dusk Dragon","Mirrorjade the Iceblade Dragon"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Fallen of the White Dragon","Blazing Cartesia, the Virtuous"],"grave":["Branded Fusion","Fallen of Albaz","Ghost Ogre & Snow Rabbit","Aluber the Jester of Despia","Titaniklad the Ash Dragon"],"banished":[]}
  },
  {
    id:"int-aluber-cartesia-ash", deck:"branded", first:true, opponent:"blueeyes",
    title:"White Dragon opens Cartesia's second route", hand:["Aluber the Jester of Despia","Blazing Cartesia, the Virtuous","Fallen of the White Dragon","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring"],
    oppHand:["Ash Blossom & Joyous Spring","Sage with Eyes of Blue","Primite Lordly Lode","Blue-Eyes White Dragon","Effect Veiler","Infinite Impermanence"],
    skipped:"Azure T2 draw Infinite Impermanence. Check T1 safe pause and T2 Sage search / Ecclesia order. Accept both optional Ecclesia and Cartesia returns in T2 End, plus Dogma add in offered order. Ecclesia's own card text reads ‘You can’; choose to take the return, not a mandatory effect.",
    // Paper stop: T2 End. Branded M2 Granguignol, M3 White Dragon, M4 Sanctifire; hand Ash, second White Dragon, F&V, Cartesia, Incredible Ecclesia; GY Branded Fusion, Titaniklad, enemy-turn Albaz, Ogre, Aluber, Dogma. Opponent no field; GY Ash, Sage; hand Lode, Blue-Eyes, Veiler, Imperm, Maiden. LP unchanged. T2 opponent controls Sage during original Albaz trigger, so they cannot use Imperm from hand there; when field clears, script declines any later Imperm. All three independent End Phase effects can resolve legally in any order. Don't let the T1 lock carry to T2.
    steps:[
      {caption:"Normal Summon Aluber.", picks:[{act:/^Normal Summon · Aluber the Jester of Despia/}]},
      {caption:"Add Branded Fusion.", picks:[{act:/Aluber the Jester of Despia/}, {cards:["Branded Fusion"], from:1}]},
      {caption:"Activate Branded Fusion.", picks:[{act:/Branded Fusion/}]},
      {caption:"Ash stops Branded Fusion before any materials move.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Send Titaniklad to Special Summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Titaniklad the Ash Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Use White Dragon's name to bring out Cartesia.", picks:[{act:/Blazing Cartesia, the Virtuous/}]},
      {caption:"Titaniklad adds a second White Dragon in your End Phase.", picks:[{act:/^End turn/}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of the White Dragon"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}, {act:/^Normal Summon · Sage with Eyes of Blue/, opp:true}, {act:/Sage with Eyes of Blue/, opp:true}]},
      {caption:"Tribute Incredible Ecclesia while Sage searches.", picks:[{act:/Incredible Ecclesia, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}, {cards:["Maiden of White"], from:1, opp:true}]},
      {caption:"Use Albaz and their Sage to Fusion Summon Sanctifire.", picks:[{act:/Fallen of Albaz/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}, {cards:["Albion the Sanctifire Dragon"], from:64}, {cards:["Sage with Eyes of Blue"], from:4}]},
      {caption:"Fuse Cartesia and Aluber into Granguignol.", picks:[{act:/^Enter Battle Phase/, opp:true}, {act:/Blazing Cartesia, the Virtuous/}, {cards:["Granguignol the Dusk Dragon"], from:64}, {cards:["Blazing Cartesia, the Virtuous","Aluber the Jester of Despia"], from:4}]},
      {caption:"Granguignol sends Dogma to the GY.", picks:[{act:/Granguignol the Dusk Dragon/}, {cards:["The Dragon that Devours the Dogma"], from:64}]},
      {caption:"Dogma adds The Fallen & The Virtuous.", picks:[{act:/^End turn/, opp:true}, {act:/The Dragon that Devours the Dogma/}, {cards:["The Fallen & The Virtuous"], from:1}]},
      {caption:"Return Cartesia from GY.", picks:[{act:/Blazing Cartesia, the Virtuous/}, {act:/Incredible Ecclesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":["Granguignol the Dusk Dragon","Fallen of the White Dragon","Albion the Sanctifire Dragon"],"spells":[],"hand":["Ash Blossom & Joyous Spring","Fallen of the White Dragon","The Fallen & The Virtuous","Blazing Cartesia, the Virtuous","Incredible Ecclesia, the Virtuous"],"grave":["Branded Fusion","Titaniklad the Ash Dragon","Fallen of Albaz","Ghost Ogre & Snow Rabbit","Aluber the Jester of Despia","The Dragon that Devours the Dogma"],"banished":[]}
  },
  {
    id:"int-mourner-burn-ash", deck:"branded", first:true, opponent:"branded",
    title:"Bank the burn with F&V when Ecclesia is stopped", hand:["Fallen of the White Dragon","Ghost Mourner & Moonlit Chill","The Fallen & The Virtuous","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring"],
    oppHand:["Fallen of the White Dragon","Ash Blossom & Joyous Spring","Aluber the Jester of Despia","Nadir Servant","Branded Fusion","Branded in White"],
    side:{"in":["Ghost Mourner & Moonlit Chill"],"out":["Mulcharmy Fuwalos"]},
    skipped:"Post-side +1 Ghost Mourner / -1 Mulcharmy Fuwalos. Opponent T2 draw Branded in White. Verify physical opposing White target, TCG trigger order and optional Ecclesia return. Source end: opponent 6200 LP. Ecclesia's own card text reads ‘You can’; choose to take the return, not a mandatory effect. Test loader applies route.side; production integration must explicitly support it. Both burns replayed as 1800.",
    // Paper stop: T2 End. Learner M2 White Dragon; hand Ogre, Ash, original Albaz, Incredible Ecclesia; GY Rindbrumm, Mourner, Titaniklad, F&V. Opponent no field, hand Aluber, Nadir, Branded Fusion, Branded in White; GY Dark Dragon, Ash, White Dragon. LP 8000 learner / 6200 opponent. **Chain order is not interchangeable** at step 4: turn player's optional field trigger precedes non-turn player's optional hand trigger here; test this hand trigger sequencing. If the engine cannot represent it, keep the spec unlinked rather than forcing White to Summon after a negation. The End Phase order is flexible.
    steps:[
      {caption:"Send Rindbrumm to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Rindbrumm the Striking Dragon"], from:64}]},
      {caption:"White Dragon brings out Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set F&V as a second way to cash in the burn.", picks:[{act:/^Set · The Fallen & The Virtuous/}, {act:/^End turn/}, {act:/Fallen of the White Dragon/, opp:true}, {cards:["Ecclesia and the Dark Dragon"], from:64, opp:true}]},
      {caption:"Mourner marks the just-Summoned White Dragon.", picks:[{act:/Fallen of the White Dragon/, opp:true}, {act:/Ghost Mourner & Moonlit Chill/}]},
      {caption:"Tribute Incredible Ecclesia for original Albaz.", picks:[{act:/^Enter Battle Phase/, opp:true}, {act:/Incredible Ecclesia, the Virtuous/}]},
      {caption:"Ash stops the Albaz summon, not Mourner's earlier mark.", picks:[{act:/Ash Blossom & Joyous Spring/, opp:true}]},
      {caption:"Destroy their marked White Dragon with F&V.", picks:[{act:/The Fallen & The Virtuous/}, {act:/^Destroy 1 face-up/}, {cards:["Titaniklad the Ash Dragon"], from:64}, {cards:["Fallen of the White Dragon"], from:4}]},
      {caption:"Titaniklad adds the original Albaz in their End Phase.", picks:[{act:/^End turn/, opp:true}, {act:/Titaniklad the Ash Dragon/}, {cards:["Fallen of Albaz"], from:1}, {act:/^Add (?:the card|to (?:the )?hand)/}, {act:/Incredible Ecclesia, the Virtuous/}, {settle:true}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon"],"spells":[],"hand":["Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Fallen of Albaz","Incredible Ecclesia, the Virtuous"],"grave":["Rindbrumm the Striking Dragon","Ghost Mourner & Moonlit Chill","Titaniklad the Ash Dragon","The Fallen & The Virtuous"],"banished":[]}
  },
  {
    id:"int-mourner-burn-ogre", deck:"branded", first:true, opponent:"branded",
    title:"Fuse away Albaz before Ogre can destroy him", hand:["Fallen of the White Dragon","Ghost Mourner & Moonlit Chill","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Super Polymerization"],
    oppHand:["Fallen of the White Dragon","Ghost Ogre & Snow Rabbit","Incredible Ecclesia, the Virtuous","Aluber the Jester of Despia","Nadir Servant","Branded Fusion"],
    side:{"in":["Ghost Mourner & Moonlit Chill"],"out":["Mulcharmy Fuwalos"]},
    skipped:"Post-side +1 Ghost Mourner / -1 Mulcharmy Fuwalos. Opposing T2 draw Branded Fusion. Use the opposing White, not your White: verify field candidate order for last:true. Do not settle Ogre before player Super Poly CL3. Source end: opponent 6200 LP. Test loader applies route.side; production integration must explicitly support it. Both burns replayed as 1800.",
    // Paper stop: T2 Main 1. Learner M2 White Dragon, M4 Alba-Lenatus (Fusion Summoned); hand empty; GY Rindbrumm, Mourner, Incredible Ecclesia, original Albaz, Ghost Ogre, Ash, Super Poly. Opponent no field; GY Dark Dragon, White Dragon, Ghost Ogre; hand Incredible Ecclesia, Aluber, Nadir, Branded Fusion. LP 8000 learner / 6200 opponent. No simultaneous triggers. Stop before End Phase; learner Rindbrumm was sent on a prior turn and neither of the two turn-2 materials was a Fusion Monster.
    steps:[
      {caption:"Send Rindbrumm to summon White Dragon.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Rindbrumm the Striking Dragon"], from:64}]},
      {caption:"White Dragon summons Incredible Ecclesia.", picks:[{act:/Fallen of the White Dragon/}, {cards:["Incredible Ecclesia, the Virtuous"], from:1}]},
      {caption:"Set Super Poly for their turn.", picks:[{act:/^Set · Super Polymerization/}, {act:/^End turn/}, {act:/Fallen of the White Dragon/, opp:true}, {cards:["Ecclesia and the Dark Dragon"], from:64, opp:true}]},
      {caption:"Discard Mourner to mark their new Dragon.", picks:[{yes:false, opp:true}, {act:/Ghost Mourner & Moonlit Chill/}]},
      {caption:"Tribute Incredible Ecclesia for original Albaz.", picks:[{act:/^Enter Battle Phase/, opp:true}, {act:/Incredible Ecclesia, the Virtuous/}, {cards:["Fallen of Albaz"], from:1}]},
      {caption:"Discard Ghost Ogre to activate Albaz.", picks:[{act:/Fallen of Albaz/}, {cards:["Ghost Ogre & Snow Rabbit"], from:2}]},
      {caption:"Their Ogre threatens to destroy Albaz.", picks:[{act:/Ghost Ogre & Snow Rabbit/, opp:true}]},
      {caption:"Chain Super Poly and make Alba-Lenatus before Ogre resolves.", picks:[{act:/Super Polymerization/}, {cards:["Ash Blossom & Joyous Spring"], from:2}, {cards:["Alba-Lenatus the Abyss Dragon"], from:64}, {cards:["Fallen of Albaz","Fallen of the White Dragon"], from:4, last:true}, {settle:true}]}
    ],
    expect:{"monsters":["Fallen of the White Dragon","Alba-Lenatus the Abyss Dragon"],"spells":[],"hand":[],"grave":["Rindbrumm the Striking Dragon","Ghost Mourner & Moonlit Chill","Incredible Ecclesia, the Virtuous","Fallen of Albaz","Ghost Ogre & Snow Rabbit","Ash Blossom & Joyous Spring","Super Polymerization"],"banished":[]}
  }
];

export default [...interruptedEarly, ...interruptedLate];
