// 4 Dec 2026: ChatGPT dot's RELAY-479/482 routes, file as delivered (Handover). Claude re-ran every default-exported route on c56b54b: all pass.
// Authored by ChatGPT - pending Seto/team fact check.
// RELAY-479 Part B, other decks. Kit c56b54b. See matching test log for scope.
// Draft r1 remains in Handover. Only default-exported routes were submitted for passing engine tests.
// Nothing is enabled in the app or preview by this file.

const batch0 = (()=>{
// Authored by ChatGPT - pending Seto/team fact check
// RELAY-479 Part A; translates RELAY-475 Ink Riot / Toons (2026).
// c56b54b: 6/6 real engine routes OK. Exact end zones, LP and skips audited separately.
// All deck/hand/card names below follow RELAY-460a and the current RELAY-469 Branded delta.
// No side changes. Opponent passes except scripted opp:true picks.
// The real checker includes Field Zone; exact zone and LP assertions are logged separately.
const out = [
  {
    id:'toon-stone-red-eyes', deck:'toon', first:true, opponent:'branded',
    title:'One Black Stone gives you Red-Eyes',
    hand:['The Black Stone of Legend','Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Mulcharmy Purulia','Infinite Impermanence'],
    oppHand:['Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Blazing Cartesia, the Virtuous','Fallen of the White Dragon'],
    steps:[
      {caption:'Normal Summon Black Stone to start your Toon line.',
       picks:[{act:/^Normal Summon · The Black Stone of Legend/},{act:/^Your Monster zone 3$/}]},
      {caption:'Trade Black Stone for Red-Eyes Toon Dragon from the Deck.',
       picks:[{act:/^Activate · The Black Stone of Legend/},{cards:['Red-Eyes Toon Dragon']},{act:/^Your Monster zone 3$/},{settle:true}]}
    ],
    expect:{monsters:['Red-Eyes Toon Dragon'],spells:[],hand:['Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Mulcharmy Purulia','Infinite Impermanence'],grave:['The Black Stone of Legend']}
  },
  {
    id:'toon-table-stone', deck:'toon', first:true, opponent:'branded',
    title:'Put Kingdom behind Red-Eyes',
    hand:['Toon Table of Contents','The Black Stone of Legend','Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Infinite Impermanence'],
    oppHand:['Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Blazing Cartesia, the Virtuous','Fallen of the White Dragon'],
    skipped:'Reproduce a seed where Kingdom’s top-three banish leaves at least one Red-Eyes Toon Dragon in Deck.',
    steps:[
      {caption:'Use Toon Table of Contents to find Bookmark.',
       picks:[{act:/^Activate · Toon Table of Contents/},{cards:['Toon Bookmark']},{settle:true}]},
      {caption:'Take Toon Kingdom and leave Bookmark in the Graveyard.',
       picks:[{act:/^Activate · Toon Bookmark/},{cards:['Toon Kingdom']},{settle:true}]},
      {caption:'Play Toon Kingdom to protect your Toons.',
       picks:[{act:/^Activate · Toon Kingdom/},{settle:true}]},
      {caption:'Normal Summon Black Stone behind your Kingdom.',
       picks:[{act:/^Normal Summon · The Black Stone of Legend/},{act:/^Your Monster zone 3$/}]},
      {caption:'Turn Black Stone into Red-Eyes Toon Dragon.',
       picks:[{act:/^Activate · The Black Stone of Legend/},{cards:['Red-Eyes Toon Dragon']},{act:/^Your Monster zone 3$/},{settle:true}]}
    ],
    expect:{monsters:['Red-Eyes Toon Dragon'],spells:['Toon Kingdom'],hand:['Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Infinite Impermanence'],grave:['Toon Table of Contents','Toon Bookmark','The Black Stone of Legend']}
  },
  {
    id:'toon-comic-hand-aluber', deck:'toon', first:false, opponent:'branded',
    title:'Turn their attacker into a Toon',
    hand:['Toon Kingdom','Comic Hand','Ash Blossom & Joyous Spring','Mulcharmy Purulia','Infinite Impermanence','Mulcharmy Fuwalos'],
    oppHand:['Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Blazing Cartesia, the Virtuous','Fallen of the White Dragon'],
    skipped:'Opponent Normal Summons Aluber and declines the search on T1. T2 draw is fixed as Mulcharmy Fuwalos by the sixth hand entry.',
    steps:[
      {caption:'Branded Normal Summons Aluber and leaves it on the field.',
       picks:[{act:/^Normal Summon · Aluber the Jester of Despia/,opp:true},{act:/^Your Monster zone 3$/,opp:true},{yes:false,opp:true}]},
      {caption:'Branded passes without setting a card.',
       picks:[{act:/^End turn/,opp:true}]},
      {caption:'Open Toon Kingdom so Comic Hand can be played.',
       picks:[{act:/^Activate · Toon Kingdom/},{settle:true}]},
      {caption:'Steal Aluber with Comic Hand and turn it into a Toon.',
       picks:[{act:/^Activate · Comic Hand/},{cards:['Aluber the Jester of Despia']},{act:/^Your Monster zone 3$/},{settle:true}]},
      {caption:'Enter Battle with their Aluber on your side.',
       picks:[{act:/^Enter Battle Phase/}]},
      // Advance to Main Phase 2 so the runner cannot end at Battle start with no damage.
      {caption:'Attack directly for 1800 with the stolen Aluber.',
       picks:[{act:/^Attack · Aluber the Jester of Despia/}]},
      {caption:'Move to Main Phase 2 after the direct hit.',
       picks:[{act:/^Enter Main Phase 2/},{idle:true}]}
    ],
    expect:{monsters:['Aluber the Jester of Despia'],spells:['Toon Kingdom','Comic Hand'],hand:['Ash Blossom & Joyous Spring','Mulcharmy Purulia','Infinite Impermanence','Mulcharmy Fuwalos'],grave:[]}
    // Additional paper expectation: opponent has no field / GY, 6200 LP; actor has three face-down banished.
  },
  {
    id:'toonfriend-rabbit-terror', deck:'toonfriend', first:true, opponent:'branded',
    title:'One Rabbit sets a negate',
    hand:['Funny Dark Rabbit','Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback',"Harpie's Feather Duster"],
    oppHand:['Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Blazing Cartesia, the Virtuous','Fallen of the White Dragon'],
    steps:[
      {caption:'Normal Summon Rabbit to reach your Field Spell.',
       picks:[{act:/^Normal Summon · Funny Dark Rabbit/},{act:/^Your Monster zone 3$/}]},
      // Exact c56b54b order: choose the card, then Place.
      {caption:'Place Perfect Toon World straight from the Deck.',
       picks:[{act:/^Activate · Funny Dark Rabbit/},{cards:['Toon World the Perfect World']},{act:/^Place/},{settle:true}]},
      {caption:'Search for Evil Box with Perfect Toon World.',
       picks:[{act:/^Activate · Toon World the Perfect World/},{cards:['Evil Box']},{settle:true}]},
      // Decline Perfect World’s dodge before accepting the optional Box trap follow-up.
      {caption:'Summon Evil Box and Set Toon Terror.',
       picks:[{act:/^Activate · Evil Box/},{yes:false},{act:/^Your Monster zone 4$/},{yes:true},{cards:['Toon Terror']},{act:/^Set/},{act:/^Your Spell \/ Trap zone 3$/},{settle:true}]}
    ],
    expect:{monsters:['Funny Dark Rabbit','Evil Box'],spells:['Toon World the Perfect World','Toon Terror'],hand:['Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback',"Harpie's Feather Duster"],grave:[]}
  },
  {
    id:'toonfriend-cat-eats-aluber', deck:'toonfriend', first:true, opponent:'branded',
    title:'Comic Cat trades their Aluber for your boss',
    hand:['Toon World the Perfect World','Comic Cat','Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback'],
    oppHand:['Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Blazing Cartesia, the Virtuous','Fallen of the White Dragon','Gold Sarcophagus'],
    skipped:'Opponent T2 draw is Gold Sarcophagus, stacked as its sixth card.',
    steps:[
      {caption:'Open Perfect Toon World before putting down Comic Cat.',
       picks:[{act:/^Activate · Toon World the Perfect World/},{settle:true}]},
      {caption:'Normal Summon Comic Cat and keep it for their Main Phase.',
       picks:[{act:/^Normal Summon · Comic Cat/},{act:/^Your Monster zone 3$/}]},
      {caption:'Find Evil Box as a second body.',
       picks:[{act:/^Activate · Toon World the Perfect World/},{cards:['Evil Box']},{settle:true}]},
      // Decline Perfect World’s dodge before accepting the optional Box trap follow-up.
      {caption:'Summon Evil Box and Set Toon Terror.',
       picks:[{act:/^Activate · Evil Box/},{yes:false},{act:/^Your Monster zone 4$/},{yes:true},{cards:['Toon Terror']},{act:/^Set/},{act:/^Your Spell \/ Trap zone 3$/},{settle:true}]},
      {caption:'Pass with Comic Cat and Toon Terror ready.',
       picks:[{act:/^End turn/}]},
      {caption:'Aluber arrives and tries to search.',
       picks:[{act:/^Normal Summon · Aluber the Jester of Despia/,opp:true},{act:/^Your Monster zone 3$/,opp:true},{act:/^Activate · Aluber the Jester of Despia/,opp:true}]},
      // Do not default-settle before Cat here. Opponent needs to choose Branded Fusion when CL1 finally resolves.
      // Decline Perfect World dodge at the start of both resolving links.
      {caption:'Trade their Aluber for Toon Black Luster Soldier; their search still resolves.',
       picks:[{act:/^Chain · Comic Cat/},{yes:false},{cards:['Aluber the Jester of Despia']},{cards:['Toon Black Luster Soldier']},{act:/^Your Monster zone 2$/},{yes:false},{cards:['Branded Fusion'],opp:true},{settle:true}]}
    ],
    expect:{monsters:['Comic Cat','Evil Box','Toon Black Luster Soldier'],spells:['Toon World the Perfect World','Toon Terror'],hand:['Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback'],grave:[]}
    // Paper opponent end: Aluber in GY, Branded Fusion added to hand, no field.
  },
  {
    id:'toonfriend-perfect-world-dodge', deck:'toonfriend', first:true, opponent:'branded',
    title:'Let one effect miss, then bring your Toon back',
    hand:['Toon World the Perfect World','The Black Stone of Legend','Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback'],
    oppHand:['The Fallen & The Virtuous','Aluber the Jester of Despia','Nadir Servant','Ash Blossom & Joyous Spring','Fallen of the White Dragon','Gold Sarcophagus'],
    skipped:'Opponent sends Ecclesia and the Dark Dragon for F&V in Main Phase after drawing its stacked sixth card Gold Sarcophagus.',
    steps:[
      {caption:'Put Perfect Toon World in the Field Zone.',
       picks:[{act:/^Activate · Toon World the Perfect World/},{settle:true}]},
      {caption:'Normal Summon Black Stone to put a Toon on the board.',
       picks:[{act:/^Normal Summon · The Black Stone of Legend/},{act:/^Your Monster zone 3$/}]},
      {caption:'Summon Red-Eyes Toon Dragon from the Deck.',
       picks:[{act:/^Activate · The Black Stone of Legend/},{cards:['Red-Eyes Toon Dragon']},{act:/^Your Monster zone 3$/},{settle:true}]},
      {caption:'Pass with Red-Eyes and Perfect Toon World face-up.',
       picks:[{act:/^End turn/}]},
      {caption:'Branded targets Red-Eyes with The Fallen & The Virtuous.',
       picks:[{act:/^Activate · The Fallen & The Virtuous/,opp:true},{act:/destroy|send.*Extra Deck/i,opp:true},{cards:['Ecclesia and the Dark Dragon'],opp:true},{cards:['Red-Eyes Toon Dragon'],opp:true}]},
      // This conditional resolution choice is not a Chain Link, Counter Trap, or second Special Summon.
      {caption:'Dodge with Red-Eyes, then return it after the removal misses.',
       picks:[{yes:true},{cards:['Red-Eyes Toon Dragon']},{act:/^Your Monster zone 3$/},{settle:true}]}
    ],
    expect:{monsters:['Red-Eyes Toon Dragon'],spells:['Toon World the Perfect World'],hand:['Ash Blossom & Joyous Spring','Mulcharmy Purulia','Toon Rollback'],grave:['The Black Stone of Legend']}
    // Paper opponent end: F&V and Ecclesia and the Dark Dragon in GY; no field.
  }
];

return {out, parked:[]};
})();

const batch1 = (()=>{
const out = [
// Authored by ChatGPT - pending Seto/team fact check.
// RELAY-479 Part A: Azure Sovereign r2 and Sealed Horizon, six route objects.
// Tested with the supplied c56b54b OCG engine: all six routes passed.
// Actual browser/tablet presentation and independent team review: not checked.
{
  id:'blueeyes-sage-spirit', deck:'blueeyes', first:true, opponent:'branded',
  title:'One Sage, one Spirit Dragon',
  hand:['Sage with Eyes of Blue','Ash Blossom & Joyous Spring','Effect Veiler','Ghost Belle & Haunted Mansion','Infinite Impermanence'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant'],
  steps:[
    {caption:'Normal Summon Sage.',picks:[{act:/^Normal Summon · Sage with Eyes of Blue/},{act:/^Your Monster zone 2$/i}]},
    {caption:'Sage finds Maiden of White.',picks:[{act:/Sage with Eyes of Blue/},{cards:['Maiden of White']}]},
    {caption:'Maiden puts True Light face-up.',picks:[{act:/^Activate · Maiden of White/},{cards:['True Light']},{act:/^Your Spell \/ Trap zone 2$/i}]},
    {caption:'Turn Sage into Spirit with Eyes of Blue.',picks:[{act:/^(?:Link|Special) Summon · Spirit with Eyes of Blue/},{cards:['Sage with Eyes of Blue']},{act:/^Your Monster zone Extra 1$/i}]},
    {caption:'Spirit finds Mausoleum of White.',picks:[{act:/Spirit with Eyes of Blue/},{cards:['Mausoleum of White']},{act:/add.*(?:card|hand)/i}]},
    {caption:'Activate Mausoleum of White.',picks:[{act:/^Activate · Mausoleum of White/},{settle:true}]},
    {caption:'Mausoleum sends Blue-Eyes to your Graveyard.',picks:[{act:/^Activate · Mausoleum of White/},{cards:['Spirit with Eyes of Blue']},{cards:['Blue-Eyes White Dragon']}]},
    {caption:'Tribute the Link to revive Blue-Eyes.',picks:[{act:/^Activate · Spirit with Eyes of Blue/},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Blue-Eyes brings Maiden back.',picks:[{act:/Maiden of White/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Synchro Summon Blue-Eyes Spirit Dragon.',picks:[{act:/^(?:Synchro|Special) Summon · Blue-Eyes Spirit Dragon/},{cards:['Maiden of White']},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]}
  ],
  expect:{monsters:['Blue-Eyes Spirit Dragon'],spells:['True Light','Mausoleum of White'],
    hand:['Ash Blossom & Joyous Spring','Effect Veiler','Ghost Belle & Haunted Mansion','Infinite Impermanence'],
    grave:['Sage with Eyes of Blue','Spirit with Eyes of Blue','Maiden of White','Blue-Eyes White Dragon']}
  // Additional assertions/manual checks: M3 Spirit DEF; S2 True Light face-up, Field Zone Mausoleum.
  // Opponent still has five cards; no field/GY. Five learner summons: 1 Normal and 4 Special.
},
{
  id:'blueeyes-lode-maiden', deck:'blueeyes', first:true, opponent:'branded',
  title:'Put Drillbeam behind Spirit Dragon',
  hand:['Primite Lordly Lode','Maiden of White','Ash Blossom & Joyous Spring','Effect Veiler','Infinite Impermanence'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant'],
  steps:[
    {caption:'Activate Lordly Lode and add Drillbeam.',picks:[{act:/^Activate · Primite Lordly Lode/},{act:/^Your Spell \/ Trap zone 1$/i},{cards:['Primite Drillbeam']}]},
    {caption:'Maiden puts True Light in place.',picks:[{act:/^Activate · Maiden of White/},{cards:['True Light']},{act:/^Your Spell \/ Trap zone 2$/i}]},
    {caption:'Name Blue-Eyes and summon it from the Deck.',picks:[{act:/^Activate · Primite Lordly Lode/},{act:/^Blue-Eyes White Dragon$/},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i}]},
    {caption:'Maiden returns from the Graveyard.',picks:[{act:/Maiden of White/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]}, // Trigger starts in GY; legal under Lode.
    {caption:'Synchro Summon Blue-Eyes Spirit Dragon.',picks:[{act:/^(?:Synchro|Special) Summon · Blue-Eyes Spirit Dragon/},{cards:['Maiden of White']},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'True Light brings Blue-Eyes back beside Spirit Dragon.',picks:[{act:/^Activate · True Light/},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Set Drillbeam behind the Normal Monster.',picks:[{act:/^Set · Primite Drillbeam/},{act:/^Your Spell \/ Trap zone 3$/i},{idle:true}]}
  ],
  expect:{monsters:['Blue-Eyes White Dragon','Blue-Eyes Spirit Dragon'],spells:['Primite Lordly Lode','True Light','Primite Drillbeam'],
    hand:['Ash Blossom & Joyous Spring','Effect Veiler','Infinite Impermanence'],grave:['Maiden of White']}
  // Additional checks: M2 White Dragon DEF, M3 Spirit DEF; S1 Lode and S2 True Light face-up,
  // S3 Drillbeam face-down. Four Special Summons; no Normal Summon. No second Maiden revival.
},
{
  id:'blueeyes-spirit-ultimate-tag', deck:'blueeyes', first:true, opponent:'branded',
  title:'Tag into Ultimate, then rebuild',
  hand:['Maiden of White','Blue-Eyes White Dragon','Ash Blossom & Joyous Spring','Effect Veiler','Infinite Impermanence'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant','Ash Blossom & Joyous Spring'],
  steps:[
    {caption:'Maiden places True Light face-up.',picks:[{act:/^Activate · Maiden of White/},{cards:['True Light']},{act:/^Your Spell \/ Trap zone 2$/i}]},
    {caption:'True Light brings out Blue-Eyes from your hand.',picks:[{act:/^Activate · True Light/},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Maiden revives herself.',picks:[{act:/Maiden of White/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Turn Maiden and Blue-Eyes into Spirit Dragon.',picks:[{act:/^(?:Synchro|Special) Summon · Blue-Eyes Spirit Dragon/},{cards:['Maiden of White']},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Pass with Spirit Dragon ready.',picks:[{act:/^End turn/i},{act:/^Do not chain$/i},{act:/^Do not chain$/i},{act:/^Do not chain$/i}]},
    {caption:'Trade Spirit Dragon for Ultimate before their Main Phase.',picks:[{act:/Blue-Eyes Spirit Dragon/},{cards:['Blue-Eyes Ultimate Spirit Dragon']},{act:/^Your Monster zone 3$/i}]},
    {caption:'Ultimate negates Aluber’s search.',picks:[{act:/^Normal Summon · Aluber the Jester of Despia/,opp:true},{act:/^Your Monster zone 3$/i,opp:true},{act:/Aluber the Jester of Despia/,opp:true},{act:/Blue-Eyes Ultimate Spirit Dragon/},{settle:true}]},
    {caption:'Bring Blue-Eyes back when Ultimate is destroyed.',picks:[{act:/^End turn/i,opp:true},{act:/^Chain · Blue-Eyes Spirit Dragon$/},{act:/Blue-Eyes Ultimate Spirit Dragon/},{cards:['Blue-Eyes White Dragon']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Blue-Eyes brings Maiden back again.',picks:[{act:/Maiden of White/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]}
  ],
  expect:{monsters:['Maiden of White','Blue-Eyes White Dragon'],spells:['True Light'],
    hand:['Ash Blossom & Joyous Spring','Effect Veiler','Infinite Impermanence'],
    grave:['Blue-Eyes Spirit Dragon','Blue-Eyes Ultimate Spirit Dragon']}
  // Extra oppHand entry stacks the T2 draw after the opening five. Three post-End-Turn pass
  // prompts take this exact stack to T2 Standby; the trace confirms the tag there before Aluber.
  // Additional checks: T2 opponent End; opponent M3 Aluber ATK; hand Branded Fusion,
  // Gold Sarcophagus, Branded in White, Nadir Servant, Ash Blossom & Joyous Spring; GY empty.
  // If Study uses assisted zones, learner M2 Maiden DEF, M3 Blue-Eyes DEF, S2 True Light.
},
{
  id:'kashtira-unicorn-shangri', deck:'kashtira', first:true, opponent:'branded',
  title:'One Unicorn turns into a zone lock',
  hand:['Kashtira Unicorn','Macro Cosmos','Waking the Dragon','Interrupted Kaiju Slumber','The Ascended of Thunder'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant','The Fallen & The Virtuous','Fallen of the White Dragon','Ash Blossom & Joyous Spring'],
  steps:[
    {caption:'Special Summon Unicorn to your empty field.',picks:[{act:/^Special Summon · Kashtira Unicorn/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?Attack(?: Position)?$/i}]},
    {caption:'Unicorn finds Kashtiratheosis.',picks:[{act:/^Activate · Kashtira Unicorn/},{cards:['Kashtiratheosis']}]},
    {caption:'Use Theosis to summon Fenrir beside Unicorn.',picks:[{act:/^Activate · Kashtiratheosis/},{cards:['Kashtira Unicorn']},{cards:['Kashtira Fenrir']},{act:/^Your Monster zone 4$/i}]},
    {caption:'Fenrir finds Riseheart.',picks:[{act:/^Activate · Kashtira Fenrir/},{cards:['Kashtira Riseheart']}]},
    {caption:'Overlay Unicorn and Fenrir for Shangri-Ira.',picks:[{act:/^(?:Xyz|Special) Summon · Kashtira Shangri-Ira/},{cards:['Kashtira Unicorn','Kashtira Fenrir']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Special Summon Riseheart beside Shangri-Ira.',picks:[{act:/^Activate · Kashtira Riseheart/},{act:/^Your Monster zone 2$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]}, // Hand Ignition; do not consume the Normal Summon.
    {caption:'Banish Big Bang to make Riseheart Level 7.',picks:[{act:/^Activate · Kashtira Riseheart/},{cards:['Kashtira Big Bang']}]}, // Field Ignition. Banish Deck card as cost; top three opponent cards banished face-down on resolution.
    {caption:'Big Bang targets Shangri-Ira first.',picks:[{act:/Kashtira Big Bang/},{cards:['Kashtira Shangri-Ira']}]}, // Engine CL1 (paper may reverse).
    {caption:'Shangri-Ira locks a zone first, then Big Bang frees Fenrir.',picks:[{act:/Kashtira Shangri-Ira/},{act:/^Opponent’s Monster zone 3$/i},{cards:['Kashtira Fenrir']},{yes:true},{act:/^Your Monster zone 4$/i},{act:/^(?:Face-up )?Attack(?: Position)?$/i},{settle:true}]}
   
    // SELECT_PLACE and material/yes/placement order. If engine insists Big Bang CL1,
    // swap the last two activations and move zone input before Fenrir at resolution.
  ],
  expect:{monsters:['Kashtira Riseheart','Kashtira Shangri-Ira','Kashtira Fenrir'],spells:[],
    hand:['Macro Cosmos','Waking the Dragon','Interrupted Kaiju Slumber','The Ascended of Thunder'],
    grave:['Kashtiratheosis']}
  // Additional checks: learner M2 Riseheart DEF / L7, M3 Shangri-Ira DEF with Unicorn
  // alone attached; M4 Fenrir ATK. Big Bang own face-up banished. Opp M3 locked, one
  // lock for the single 3-card event. Opposing top three (exact names): The Fallen & The
  // Virtuous, Fallen of the White Dragon, Ash Blossom & Joyous Spring; opponent GY empty.
},
{
  id:'kashtira-birth-riseheart', deck:'kashtira', first:true, opponent:'branded',
  title:'Birth turns a banished Ogre into Xyz material',
  hand:['Kashtira Birth','Kashtira Riseheart','Scareclaw Kashtira','Waking the Dragon','Macro Cosmos'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant','The Fallen & The Virtuous','Fallen of the White Dragon','Ash Blossom & Joyous Spring'],
  steps:[
    {caption:'Activate Kashtira Birth.',picks:[{act:/^Activate · Kashtira Birth/},{act:/^Your Spell \/ Trap zone 1$/i},{settle:true}]},
    {caption:'Normal Summon Riseheart.',picks:[{act:/^Normal Summon · Kashtira Riseheart/},{act:/^Your Monster zone 2$/i}]},
    {caption:'Banish Ogre and make Riseheart Level 7.',picks:[{act:/^Activate · Kashtira Riseheart/},{cards:['Kashtira Ogre']}]},
    {caption:'Birth brings the banished Ogre back.',picks:[{act:/^Activate · Kashtira Birth/},{cards:['Kashtira Ogre']},{act:/^Your Monster zone 4$/i},{act:/^(?:Face-up )?Attack(?: Position)?$/i}]},
    {caption:'Ogre searches Kashtira Preparations.',picks:[{act:/^Activate · Kashtira Ogre/},{cards:['Kashtira Preparations']}]},
    {caption:'Use the two Level 7s to make Shangri-Ira.',picks:[{act:/^(?:Xyz|Special) Summon · Kashtira Shangri-Ira/},{cards:['Kashtira Riseheart','Kashtira Ogre']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?(?:Defense|Defence)(?: Position)?$/i}]},
    {caption:'Set Preparations for the next turn.',picks:[{act:/^Set · Kashtira Preparations/},{act:/^Your Spell \/ Trap zone 2$/i},{idle:true}]}
  ],
  expect:{monsters:['Kashtira Shangri-Ira'],spells:['Kashtira Birth','Kashtira Preparations'],
    hand:['Scareclaw Kashtira','Waking the Dragon','Macro Cosmos'],grave:[]}
  // Entries 6–8 of oppHand in both Riseheart fixtures are hidden topdeck setup, not extra initial cards.
  // Additional checks: both materials attached, Birth up and Preparations Set. Three
  // marked cards face-down banished on opponent side; no zone lock. No own banished card.
},
{
  id:'kashtira-slumber-big-eye', deck:'kashtira', first:false, opponent:'branded',
  title:'Turn a Kaiju board wipe into Big Eye',
  hand:['Interrupted Kaiju Slumber','The Ascended of Thunder','Macro Cosmos','Waking the Dragon','Kashtira Overlap','Sacred Sword of Seven Stars'],
  oppHand:['Aluber the Jester of Despia','Branded Fusion','Gold Sarcophagus','Branded in White','Nadir Servant'],
  steps:[
    {caption:'They Normal Summon Aluber and end the turn.',picks:[{act:/^Normal Summon · Aluber the Jester of Despia/,opp:true},{act:/^Your Monster zone 3$/i,opp:true},{yes:false,opp:true},{act:/^End turn/i,opp:true}]},
    {caption:'Clear the field and place one Kaiju on each side.',picks:[{act:/^Activate · Interrupted Kaiju Slumber/},{cards:['Radian, the Multidimensional Kaiju']},{cards:['Kumongous, the Sticky String Kaiju']},{act:/^Your Monster zone 2$/i},{act:/^Opponent’s Monster zone 3$/i},{settle:true}]},
    {caption:'Pay 3000 LP to summon The Ascended of Thunder.',picks:[{act:/^Special Summon · The Ascended of Thunder/},{act:/^Your Monster zone 4$/i},{act:/^(?:Face-up )?Attack(?: Position)?$/i}]},
    {caption:'Overlay Radian and Ascended for Big Eye.',picks:[{act:/^(?:Xyz|Special) Summon · Number 11: Big Eye/},{cards:['Radian, the Multidimensional Kaiju','The Ascended of Thunder']},{act:/^Your Monster zone 3$/i},{act:/^(?:Face-up )?Attack(?: Position)?$/i}]},
    {caption:'Big Eye takes their Kaiju back.',picks:[{act:/^Activate · Number 11: Big Eye/},{cards:['Radian, the Multidimensional Kaiju']},{cards:['Kumongous, the Sticky String Kaiju']},{act:/^Your Monster zone 2$/i},{settle:true}]}
  ],
  expect:{monsters:['Number 11: Big Eye','Kumongous, the Sticky String Kaiju'],spells:[],
    hand:['Macro Cosmos','Waking the Dragon','Kashtira Overlap','Sacred Sword of Seven Stars'],
    grave:['Interrupted Kaiju Slumber','Radian, the Multidimensional Kaiju']}
  // Sixth learner hand entry is a stacked T2 draw, not an opening card.
  // Additional checks: learner LP 5000, opponent 8000. M3 Big Eye ATK, Ascended attached;
  // M2 Kumongous ATK (or first free MMZ if automatic). Stop T2 Main Phase 1. Opponent:
  // no field, Aluber GY, hand Branded Fusion, Gold Sarcophagus, Branded in White, Nadir.
},
];

const parkedRoutes = [];

return {out, parked:parkedRoutes};
})();

const batch2 = (()=>{
// Authored by ChatGPT - pending Seto/team fact check.
// RELAY-479 Part B proof: exact RELAY-481 engine c56b54b; no engine/deck edits.
// Six going-second hands include the specified turn-two draw as entry six.
// Names, intended endpoints, and corresponding field piles preserved.
// Crew check and tablet playback: not checked.
const out = [
  {
    "id": "enc-mikanko-noble-twins",
    "deck": "mikanko",
    "first": false,
    "opponent": "branded",
    "title": "Noble Twins makes Uzuhime",
    "hand": [
      "Mikanko Shinbu - Noble Twins",
      "Forbidden Droplet",
      "Preparation of Rites",
      "Lightning Storm",
      "Cosmic Cyclone",
      "Harpie's Feather Duster"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: opponent's Aluber and the exact sixth draw are scripted; halt before Battle.",
    "steps": [
      {
        "caption": "Branded Normal Summons Aluber and skips the search.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Aluber the Jester of Despia/i,
            "opp": true
          },
          {
            "yes": false,
            "opp": true
          }
        ]
      },
      {
        "caption": "Branded passes with Aluber in Attack Position.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Send Sanaki and Set Fire Dance with Noble Twins.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Mikanko Shinbu - Noble Twins/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee"
            ]
          },
          {
            "yes": true
          },
          {
            "cards": [
              "Mikanko Fire Dance"
            ]
          },
          {
            "yes": false
          }
        ]
      },
      {
        "caption": "Fire Dance brings Sanaki back and equips her.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Mikanko Fire Dance/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee"
            ]
          }
        ]
      },
      {
        "caption": "Trigger Sanaki to Special Summon Ha-Re from the Deck.",
        "picks": [
          {
            "act": /Sanaki the Mikanko Devotee/i
          },
          {
            "cards": [
              "Ha-Re the Sword Mikanko"
            ]
          }
        ]
      },
      {
        "caption": "Overlay Sanaki and Ha-Re for Uzuhime in Attack Position.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Uzuhime the Manifested Mikanko/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee",
              "Ha-Re the Sword Mikanko"
            ]
          }
        ]
      },
      {
        "caption": "Use Uzuhime to add Double-Edged Sword.",
        "picks": [
          {
            "act": /Uzuhime the Manifested Mikanko/i
          },
          {
            "cards": [
              "Double-Edged Sword"
            ]
          }
        ]
      },
      {
        "caption": "Equip Double-Edged Sword to their Aluber.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Double-Edged Sword/i
          },
          {
            "cards": [
              "Aluber the Jester of Despia"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Uzuhime the Manifested Mikanko"
      ],
      "hand": [
        "Forbidden Droplet",
        "Preparation of Rites",
        "Lightning Storm",
        "Cosmic Cyclone",
        "Harpie's Feather Duster"
      ],
      "grave": [
        "Mikanko Shinbu - Noble Twins",
        "Mikanko Fire Dance"
      ],
      "spells": [
        "Double-Edged Sword"
      ]
    }
  },
  {
    "id": "enc-mikanko-ohime-fire-dance",
    "deck": "mikanko",
    "first": false,
    "opponent": "branded",
    "title": "Ohime sets up Fire Dance",
    "hand": [
      "Ohime the Manifested Mikanko",
      "Mikanko Fire Dance",
      "Forbidden Droplet",
      "Preparation of Rites",
      "Cosmic Cyclone",
      "Harpie's Feather Duster"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: hold Sanaki in the Graveyard, script the exact sixth draw, then halt before Battle.",
    "steps": [
      {
        "caption": "Branded Normal Summons Aluber and skips the search.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Aluber the Jester of Despia/i,
            "opp": true
          },
          {
            "yes": false,
            "opp": true
          }
        ]
      },
      {
        "caption": "Branded passes with Aluber in Attack Position.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Reveal Ohime, then add and discard Sanaki.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Ohime the Manifested Mikanko/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee"
            ]
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee"
            ]
          },
          {
            "yes": false
          }
        ]
      },
      {
        "caption": "Fire Dance summons and equips Sanaki.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Mikanko Fire Dance/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee"
            ]
          }
        ]
      },
      {
        "caption": "Trigger Sanaki to Special Summon Ha-Re from the Deck.",
        "picks": [
          {
            "act": /Sanaki the Mikanko Devotee/i
          },
          {
            "cards": [
              "Ha-Re the Sword Mikanko"
            ]
          }
        ]
      },
      {
        "caption": "Overlay Sanaki and Ha-Re for Uzuhime in Attack Position.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Uzuhime the Manifested Mikanko/i
          },
          {
            "cards": [
              "Sanaki the Mikanko Devotee",
              "Ha-Re the Sword Mikanko"
            ]
          }
        ]
      },
      {
        "caption": "Use Uzuhime to add Double-Edged Sword.",
        "picks": [
          {
            "act": /Uzuhime the Manifested Mikanko/i
          },
          {
            "cards": [
              "Double-Edged Sword"
            ]
          }
        ]
      },
      {
        "caption": "Equip Double-Edged Sword to their Aluber.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Double-Edged Sword/i
          },
          {
            "cards": [
              "Aluber the Jester of Despia"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Uzuhime the Manifested Mikanko"
      ],
      "hand": [
        "Ohime the Manifested Mikanko",
        "Forbidden Droplet",
        "Preparation of Rites",
        "Cosmic Cyclone",
        "Harpie's Feather Duster"
      ],
      "grave": [
        "Mikanko Fire Dance"
      ],
      "spells": [
        "Double-Edged Sword"
      ]
    }
  },
  {
    "id": "enc-mikanko-borrow-kaiju",
    "deck": "mikanko",
    "first": false,
    "opponent": "branded",
    "title": "Borrow your own Kaiju back",
    "hand": [
      "Jizukiru, the Star Destroying Kaiju",
      "Mikanko Water Arabesque",
      "Forbidden Droplet",
      "Preparation of Rites",
      "Cosmic Cyclone",
      "Lightning Storm"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: opponent's Aluber and the exact sixth draw are scripted; finish setting Spiritwalk.",
    "steps": [
      {
        "caption": "Branded Normal Summons Aluber and skips the search.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Aluber the Jester of Despia/i,
            "opp": true
          },
          {
            "yes": false,
            "opp": true
          }
        ]
      },
      {
        "caption": "Branded passes with Aluber in Attack Position.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Special Summon Jizukiru by Tributing their Aluber.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Jizukiru, the Star Destroying Kaiju/i
          },
          {
            "cards": [
              "Aluber the Jester of Despia"
            ]
          }
        ]
      },
      {
        "caption": "Equip Water Arabesque to the Kaiju on their side.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Mikanko Water Arabesque/i
          },
          {
            "cards": [
              "Jizukiru, the Star Destroying Kaiju"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use Arabesque to summon Hu-Li, move the Equip and retrieve Jizukiru.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Mikanko Water Arabesque/i
          },
          {
            "cards": [
              "Hu-Li the Jewel Mikanko"
            ]
          }
        ]
      },
      {
        "caption": "Hu-Li finds Mikanko Spiritwalk.",
        "picks": [
          {
            "act": /Hu-Li the Jewel Mikanko/i
          },
          {
            "cards": [
              "Mikanko Spiritwalk"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Set Spiritwalk and save Jizukiru for another turn.",
        "picks": [
          {
            "act": /^Set\s*·\s*Mikanko Spiritwalk/i
          },
          {
            "idle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Hu-Li the Jewel Mikanko"
      ],
      "hand": [
        "Jizukiru, the Star Destroying Kaiju",
        "Forbidden Droplet",
        "Preparation of Rites",
        "Cosmic Cyclone",
        "Lightning Storm"
      ],
      "grave": [],
      "spells": [
        "Mikanko Water Arabesque",
        "Mikanko Spiritwalk"
      ]
    }
  },
  {
    "id": "enc-sky-engage-zero",
    "deck": "sky",
    "first": true,
    "opponent": "branded",
    "title": "One Engage gets you to Ace = Zero",
    "hand": [
      "Sky Striker Mobilize - Engage!",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird",
      "Infinite Impermanence",
      "Forbidden Droplet"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: end after the Widow Anchor placement resolves; no End Phase search.",
    "steps": [
      {
        "caption": "Use Engage to find Hornet Drones.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i
          },
          {
            "cards": [
              "Sky Striker Mecha - Hornet Drones"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Make a Sky Striker Ace Token with Hornet Drones.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Mecha - Hornet Drones/i
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Link your token into Kagari and clear the main zones.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Kagari/i
          },
          {
            "cards": [
              "Sky Striker Ace Token"
            ]
          }
        ]
      },
      {
        "caption": "Kagari picks up Engage from the Graveyard.",
        "picks": [
          {
            "act": /Sky Striker Ace - Kagari/i
          },
          {
            "cards": [
              "Sky Striker Mobilize - Engage!"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use Engage again to find Roze.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i
          },
          {
            "cards": [
              "Sky Striker Ace - Roze"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Link Kagari into Shizuku to trigger Roze.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Shizuku/i
          },
          {
            "cards": [
              "Sky Striker Ace - Kagari"
            ]
          }
        ]
      },
      {
        "caption": "Roze joins Shizuku as the second Ace.",
        "picks": [
          {
            "act": /Sky Striker Ace - Roze/i
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use both Aces to make Ace = Zero.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace = Zero/i
          },
          {
            "cards": [
              "Sky Striker Ace - Shizuku",
              "Sky Striker Ace - Roze"
            ]
          }
        ]
      },
      {
        "caption": "Zero searches Widow Anchor for their turn.",
        "picks": [
          {
            "act": /Sky Striker Ace = Zero/i
          },
          {
            "cards": [
              "Sky Striker Mecha - Widow Anchor"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Set Widow Anchor with your main zones empty.",
        "picks": [
          {
            "act": /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i
          },
          {
            "idle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Sky Striker Ace = Zero"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Droll & Lock Bird",
        "Infinite Impermanence",
        "Forbidden Droplet"
      ],
      "grave": [
        "Sky Striker Mobilize - Engage!",
        "Sky Striker Mecha - Hornet Drones",
        "Sky Striker Ace - Kagari",
        "Sky Striker Ace - Shizuku",
        "Sky Striker Ace - Roze"
      ],
      "spells": [
        "Sky Striker Mecha - Widow Anchor"
      ]
    }
  },
  {
    "id": "enc-sky-raye-linkage",
    "deck": "sky",
    "first": false,
    "opponent": "branded",
    "title": "Hayate attacks, then Linkage gives you a fresh attacker",
    "hand": [
      "Sky Striker Ace - Raye",
      "Sky Striker Mobilize - Linkage!",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird",
      "Infinite Impermanence",
      "Forbidden Droplet"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: two direct attacks (1500 then 1600), the exact sixth draw, and the Shizuku End Phase search.",
    "steps": [
      {
        "caption": "Branded passes without committing a card.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Normal Summon Raye.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i
          }
        ]
      },
      {
        "caption": "Link Raye into Hayate and keep your main zones clear.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Hayate/i
          },
          {
            "cards": [
              "Sky Striker Ace - Raye"
            ]
          }
        ]
      },
      {
        "caption": "Enter the Battle Phase with Hayate.",
        "picks": [
          {
            "act": /^Enter Battle Phase/i
          }
        ]
      },
      {
        "caption": "Attack directly with Hayate.",
        "picks": [
          {
            "act": /^(?:Attack|Declare (?:direct )?attack)\s*·\s*Sky Striker Ace - Hayate/i
          }
        ]
      },
      {
        "caption": "Hayate sends Engage to the Graveyard.",
        "picks": [
          {
            "act": /Sky Striker Ace - Hayate/i
          },
          {
            "cards": [
              "Sky Striker Mobilize - Engage!"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "After the Damage Step, use Linkage to turn Hayate into Kagari.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Mobilize - Linkage!/i
          },
          {
            "cards": [
              "Sky Striker Ace - Hayate"
            ]
          },
          {
            "cards": [
              "Sky Striker Ace - Kagari"
            ]
          }
        ]
      },
      {
        "caption": "Kagari picks up Engage before the second attack.",
        "picks": [
          {
            "act": /Sky Striker Ace - Kagari/i
          },
          {
            "cards": [
              "Sky Striker Mobilize - Engage!"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Attack again with the fresh Kagari.",
        "picks": [
          {
            "act": /^(?:Attack|Declare (?:direct )?attack)\s*·\s*Sky Striker Ace - Kagari/i
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Enter Main Phase 2 after the two attacks.",
        "picks": [
          {
            "act": /^(?:Enter |Proceed to )?Main Phase 2/i
          }
        ]
      },
      {
        "caption": "Use Engage to search Widow Anchor.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i
          },
          {
            "cards": [
              "Sky Striker Mecha - Widow Anchor"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Link Kagari into Shizuku.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Shizuku/i
          },
          {
            "cards": [
              "Sky Striker Ace - Kagari"
            ]
          }
        ]
      },
      {
        "caption": "Set Widow Anchor with the main zones free.",
        "picks": [
          {
            "act": /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i
          }
        ]
      },
      {
        "caption": "End the turn and use Shizuku to find Shark Cannon.",
        "picks": [
          {
            "act": /^End turn/i
          },
          {
            "act": /Sky Striker Ace - Shizuku/i
          },
          {
            "cards": [
              "Sky Striker Mecha - Shark Cannon"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Sky Striker Ace - Shizuku"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Droll & Lock Bird",
        "Infinite Impermanence",
        "Forbidden Droplet",
        "Sky Striker Mecha - Shark Cannon"
      ],
      "grave": [
        "Sky Striker Ace - Raye",
        "Sky Striker Ace - Hayate",
        "Sky Striker Mobilize - Linkage!",
        "Sky Striker Ace - Kagari",
        "Sky Striker Mobilize - Engage!"
      ],
      "spells": [
        "Sky Striker Mecha - Widow Anchor"
      ]
    }
  },
  {
    "id": "enc-sky-zero-split",
    "deck": "sky",
    "first": false,
    "opponent": "branded",
    "title": "Zero trades itself for two Aces and removes a card",
    "hand": [
      "Sky Striker Ace - Raye",
      "Sky Striker Ace - Roze",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird",
      "Infinite Impermanence",
      "Forbidden Droplet"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: select Roze and Raye separately from the Graveyard, not the Deck.",
    "steps": [
      {
        "caption": "Branded Normal Summons Aluber and skips the search.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Aluber the Jester of Despia/i,
            "opp": true
          },
          {
            "yes": false,
            "opp": true
          }
        ]
      },
      {
        "caption": "Branded passes with Aluber in Attack Position.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Normal Summon Raye to start the pair.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i
          }
        ]
      },
      {
        "caption": "Bring Roze out beside Raye.",
        "picks": [
          {
            "act": /Sky Striker Ace - Roze/i
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Make Zero but decline its summon-search effect.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace = Zero/i
          },
          {
            "cards": [
              "Sky Striker Ace - Raye",
              "Sky Striker Ace - Roze"
            ]
          },
          {
            "yes": false
          }
        ]
      },
      {
        "caption": "Split Zero into Raye and Roze from the Graveyard, then destroy Aluber.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Sky Striker Ace = Zero/i
          },
          {
            "cards": [
              "Sky Striker Ace - Roze"
            ],
            "from": 16
          },
          {
            "cards": [
              "Sky Striker Ace - Raye"
            ],
            "from": 16
          },
          {
            "yes": true
          },
          {
            "cards": [
              "Aluber the Jester of Despia"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Sky Striker Ace - Raye",
        "Sky Striker Ace - Roze"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Droll & Lock Bird",
        "Infinite Impermanence",
        "Forbidden Droplet"
      ],
      "grave": [
        "Sky Striker Ace = Zero"
      ],
      "spells": []
    }
  },
  {
    "id": "enc-luna-gold-leo-wolf",
    "deck": "luna",
    "first": true,
    "opponent": "branded",
    "title": "One Gold Leo makes Liger Dancer",
    "hand": [
      "Lunalight Gold Leo",
      "Ash Blossom & Joyous Spring",
      "Infinite Impermanence",
      "Lunalight Masquerade",
      "Foolish Burial Goods"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: Hound is offered first; pass the simultaneous Gold Leo recovery only here. Later Gold Leo auto-targets the sole Black Sheep.",
    "steps": [
      {
        "caption": "Normal Summon Gold Leo.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Lunalight Gold Leo/i
          }
        ]
      },
      {
        "caption": "Use Gold Leo to add and discard Silver Hound on resolution.",
        "picks": [
          {
            "act": /Lunalight Gold Leo/i
          },
          {
            "cards": [
              "Lunalight Silver Hound"
            ]
          },
          {
            "cards": [
              "Lunalight Silver Hound"
            ]
          }
        ]
      },
      {
        "caption": "Save Gold Leo's recovery and use Silver Hound to summon Kaleido Chick.",
        "picks": [
          {
            "act": /Lunalight Silver Hound/i
          },
          {
            "cards": [
              "Lunalight Kaleido Chick"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Send Black Sheep as the cost of Kaleido Chick.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Kaleido Chick/i
          },
          {
            "cards": [
              "Lunalight Black Sheep"
            ]
          }
        ]
      },
      {
        "caption": "Recover Black Sheep with Gold Leo's second effect.",
        "picks": [
          {
            "act": /Lunalight Gold Leo/i
          }
        ]
      },
      {
        "caption": "Discard Black Sheep to find Polymerization.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Black Sheep/i
          },
          {
            "act": /(?:add|search).+Polymerization/i
          },
          {
            "cards": [
              "Polymerization"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Fuse Gold Leo and Kaleido Chick into Perfume Dancer.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Polymerization/i
          },
          {
            "cards": [
              "Lunalight Perfume Dancer"
            ]
          },
          {
            "cards": [
              "Lunalight Gold Leo",
              "Lunalight Kaleido Chick"
            ]
          }
        ]
      },
      {
        "caption": "Chain Kaleido Chick to recover Polymerization.",
        "picks": [
          {
            "act": /Lunalight Kaleido Chick/i
          },
          {
            "cards": [
              "Polymerization"
            ]
          }
        ]
      },
      {
        "caption": "Chain Perfume Dancer to find Luna Light Perfume.",
        "picks": [
          {
            "act": /Lunalight Perfume Dancer/i
          },
          {
            "cards": [
              "Luna Light Perfume"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use Luna Light Perfume to revive Kaleido Chick.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Luna Light Perfume/i
          },
          {
            "cards": [
              "Lunalight Kaleido Chick"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use the revived Chick to send the real Leo Dancer to the Graveyard.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Kaleido Chick/i
          },
          {
            "cards": [
              "Lunalight Leo Dancer"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Use Perfume's GY effect and discard the reused Polymerization to find Wolf.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Luna Light Perfume/i
          },
          {
            "cards": [
              "Polymerization"
            ]
          },
          {
            "cards": [
              "Lunalight Wolf"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Place Wolf in the Pendulum Zone.",
        "picks": [
          {
            "act": /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Wolf/i
          }
        ]
      },
      {
        "caption": "Banish Leo Dancer and three more Lunalights with Wolf to make Liger.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Wolf/i
          },
          {
            "cards": [
              "Lunalight Liger Dancer"
            ]
          },
          {
            "cards": [
              "Lunalight Leo Dancer",
              "Lunalight Gold Leo",
              "Lunalight Black Sheep",
              "Lunalight Silver Hound"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Lunalight Perfume Dancer",
        "Lunalight Kaleido Chick",
        "Lunalight Liger Dancer"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Infinite Impermanence",
        "Lunalight Masquerade",
        "Foolish Burial Goods"
      ],
      "grave": [
        "Polymerization"
      ],
      "spells": [
        "Lunalight Wolf"
      ]
    }
  },
  {
    "id": "enc-luna-chick-tiger",
    "deck": "luna",
    "first": true,
    "opponent": "branded",
    "title": "Make Tiger King without burning Polymerization",
    "hand": [
      "Lunalight Kaleido Chick",
      "Lunalight Tiger",
      "Ash Blossom & Joyous Spring",
      "Infinite Impermanence",
      "Lunalight Masquerade"
    ],
    "oppHand": [
      "Aluber the Jester of Despia",
      "Fallen of the White Dragon",
      "Nadir Servant",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos"
    ],
    "skipped": "Engine tested: choose yes for Tenki's search; decline Gold Leo after the Scale revives it.",
    "steps": [
      {
        "caption": "Normal Summon Kaleido Chick.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Lunalight Kaleido Chick/i
          }
        ]
      },
      {
        "caption": "Use Kaleido Chick to send Gold Leo to the Graveyard.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Kaleido Chick/i
          },
          {
            "cards": [
              "Lunalight Gold Leo"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Place Lunalight Tiger in the Pendulum Zone.",
        "picks": [
          {
            "act": /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Tiger/i
          }
        ]
      },
      {
        "caption": "Use the Scale to revive Gold Leo as material and skip its negated trigger.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Tiger/i
          },
          {
            "cards": [
              "Lunalight Gold Leo"
            ]
          },
          {
            "yes": false
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Stack both Level 4 Beast-Warriors into Tiger King.",
        "picks": [
          {
            "act": /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Brotherhood of the Fire Fist - Tiger King/i
          },
          {
            "cards": [
              "Lunalight Kaleido Chick",
              "Lunalight Gold Leo"
            ]
          }
        ]
      },
      {
        "caption": "Tiger King Sets Tenki straight from the Deck.",
        "picks": [
          {
            "act": /Brotherhood of the Fire Fist - Tiger King/i
          },
          {
            "cards": [
              "Fire Formation - Tenki"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Activate the Set Tenki and pick up Emerald Bird.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Fire Formation - Tenki/i
          },
          {
            "yes": true
          },
          {
            "cards": [
              "Lunalight Emerald Bird"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Brotherhood of the Fire Fist - Tiger King"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Infinite Impermanence",
        "Lunalight Masquerade",
        "Lunalight Emerald Bird"
      ],
      "grave": [],
      "spells": [
        "Lunalight Tiger",
        "Fire Formation - Tenki"
      ]
    }
  },
  {
    "id": "enc-luna-fusion-their-extra",
    "deck": "luna",
    "first": false,
    "opponent": "branded",
    "title": "Their Fusion unlocks yours",
    "hand": [
      "Lunalight Gold Leo",
      "Lunalight Fusion",
      "Ash Blossom & Joyous Spring",
      "Infinite Impermanence",
      "Lunalight Masquerade",
      "Foolish Burial Goods"
    ],
    "oppHand": [
      "Branded Fusion",
      "Ash Blossom & Joyous Spring",
      "Mulcharmy Fuwalos",
      "Nadir Servant",
      "Blazing Cartesia, the Virtuous"
    ],
    "skipped": "Engine tested: Hound CL1 and Gold Leo CL2 (engine order); Gold Leo auto-targets the sole Hound before Chick comes out.",
    "steps": [
      {
        "caption": "Branded Fusion makes Lubellion; Branded skips its optional effect.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Branded Fusion/i,
            "opp": true
          },
          {
            "cards": [
              "Lubellion the Searing Dragon"
            ],
            "opp": true
          },
          {
            "cards": [
              "Fallen of the White Dragon",
              "Aluber the Jester of Despia"
            ],
            "opp": true
          },
          {
            "yes": false,
            "opp": true
          }
        ]
      },
      {
        "caption": "Branded passes with Lubellion still on its field.",
        "picks": [
          {
            "act": /^End turn/i,
            "opp": true
          }
        ]
      },
      {
        "caption": "Normal Summon Gold Leo into their Fusion board.",
        "picks": [
          {
            "act": /^Normal Summon\s*·\s*Lunalight Gold Leo/i
          }
        ]
      },
      {
        "caption": "Use Gold Leo to add and discard Silver Hound.",
        "picks": [
          {
            "act": /Lunalight Gold Leo/i
          },
          {
            "cards": [
              "Lunalight Silver Hound"
            ]
          },
          {
            "cards": [
              "Lunalight Silver Hound"
            ]
          }
        ]
      },
      {
        "caption": "Activate Silver Hound's Deck-summon trigger.",
        "picks": [
          {
            "act": /Lunalight Silver Hound/i
          }
        ]
      },
      {
        "caption": "Chain Gold Leo; recover Hound and then summon Kaleido Chick.",
        "picks": [
          {
            "act": /Lunalight Gold Leo/i
          },
          {
            "cards": [
              "Lunalight Kaleido Chick"
            ]
          }
        ]
      },
      {
        "caption": "Use the opposing Extra Deck summon to feed Leo Dancer straight into Liger.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Fusion/i
          },
          {
            "cards": [
              "Lunalight Liger Dancer"
            ]
          },
          {
            "cards": [
              "Lunalight Leo Dancer",
              "Lunalight Silver Hound",
              "Lunalight Gold Leo",
              "Lunalight Kaleido Chick"
            ]
          },
          {
            "settle": true
          }
        ]
      },
      {
        "caption": "Send Perfume Dancer to sweep their Special Summoned monster.",
        "picks": [
          {
            "act": /^Activate\s*·\s*Lunalight Liger Dancer/i
          },
          {
            "cards": [
              "Lunalight Perfume Dancer"
            ]
          },
          {
            "settle": true
          }
        ]
      }
    ],
    "expect": {
      "monsters": [
        "Lunalight Liger Dancer"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Infinite Impermanence",
        "Lunalight Masquerade",
        "Foolish Burial Goods"
      ],
      "grave": [
        "Lunalight Fusion",
        "Lunalight Leo Dancer",
        "Lunalight Gold Leo",
        "Lunalight Kaleido Chick",
        "Lunalight Silver Hound",
        "Lunalight Perfume Dancer"
      ],
      "spells": []
    }
  }
];

return {out, parked:[]};
})();

const batch3 = (()=>{
// Authored by ChatGPT - pending Seto/team fact check
// RELAY-479 A, from RELAY-475 HERO and Time Typhoon specs.
// Real-engine Node 24 replay: 4 exported routes passed with full endpoint readback.
// Tablet rendering and independent Seto/team review: NOT CHECKED.
// All five routes use RELAY-460a names. Branded opponent hand uses the approved list.
// Expected states are for the route pilot, not the opponent.
const BRANDED_PASS = [
  'Aluber the Jester of Despia','Fallen of the White Dragon',
  'Ash Blossom & Joyous Spring','Branded Opening','Nadir Servant'
];

const translated = [
  {
    id:'hero-ahl-dark-law',deck:'hero',first:true,opponent:'branded',
    title:'One card: Shadow Mist finds Dark Law',
    hand:['A Hero Lives','Ash Blossom & Joyous Spring','Mulcharmy Fuwalos',
      'Forbidden Droplet','Favorite Contact'],
    oppHand:[...BRANDED_PASS],
    steps:[
      // Stack Shadow Mist from Deck; position resolves to default Attack.
      {caption:'Pay half your LP to bring out Shadow Mist.',
        picks:[{act:/^Activate · A Hero Lives/},{cards:['Elemental HERO Shadow Mist']},{settle:true}]},
      // The optional summon trigger is consumed here.
      {caption:'Have Shadow Mist find Mask Change.',
        picks:[{act:/Shadow Mist/},{cards:['Mask Change']},{settle:true}]},
      // Either physical Dark Law copy reaches the same named board.
      {caption:'Turn Shadow Mist into Dark Law.',
        picks:[{act:/^Activate · Mask Change/},{cards:['Elemental HERO Shadow Mist']},
          {cards:['Masked HERO Dark Law']},{settle:true}]}
    ],
    expect:{
      monsters:['Masked HERO Dark Law'],spells:[],
      hand:['Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Forbidden Droplet','Favorite Contact'],
      grave:['A Hero Lives','Elemental HERO Shadow Mist','Mask Change']
    }
  },
  {
    id:'hero-faris-malicious-dpe',deck:'hero',first:true,opponent:'branded',
    title:'Two cards: Faris and Malicious build DPE',
    hand:['Vision HERO Faris','Destiny HERO - Malicious','Ash Blossom & Joyous Spring',
      'Mulcharmy Fuwalos','Forbidden Droplet'],
    oppHand:[...BRANDED_PASS],
    steps:[
      // Faris in hand is an activation, followed by its separate on-summon trigger.
      // Leave the pending trigger for the next caption.
      {caption:'Discard Malicious to bring out Faris.',
        picks:[{act:/^Activate · Vision HERO Faris/},{cards:['Destiny HERO - Malicious']}]},
      {caption:'Have Faris place Increase in your back row.',
        picks:[{act:/Vision HERO Faris/},{cards:['Vision HERO Increase']},{settle:true}]},
      // Select the placed Increase effect.
      {caption:'Tribute Faris to move Increase onto the field.',
        picks:[{act:/^(?:Activate|Effect) · Vision HERO Increase/},{cards:['Vision HERO Faris']}]},
      {caption:'Have Increase bring out Vyon.',
        picks:[{act:/Vision HERO Increase/},{cards:['Vision HERO Vyon']}]},
      {caption:'Send Shadow Mist to the Graveyard with Vyon.',
        picks:[{act:/Vision HERO Vyon/},{cards:['Elemental HERO Shadow Mist']}]},
      {caption:'Use Shadow Mist to find Denier.',
        picks:[{act:/Shadow Mist/},{cards:['Destiny HERO - Denier']},{settle:true}]},
      {caption:'Banish Shadow Mist to find Polymerization.',
        picks:[{act:/^Activate · Vision HERO Vyon/},{cards:['Elemental HERO Shadow Mist']},
          {cards:['Polymerization']},{settle:true}]},
      // Choose both exact Link materials; allow default zone placement.
      {caption:'Link Increase and Vyon into Cross Crusader.',
        picks:[{act:/^(?:Link Summon|Special Summon) · Xtra HERO Cross Crusader/},
          {cards:['Vision HERO Increase','Vision HERO Vyon']}]},
      {caption:'Have Cross Crusader bring Malicious back.',
        picks:[{act:/Xtra HERO Cross Crusader/},{cards:['Destiny HERO - Malicious']},{settle:true}]},
      // Both material identities are explicit: field Malicious and hand Denier.
      {caption:'Fuse Malicious and Denier into Phoenix Enforcer.',
        picks:[{act:/^Activate · Polymerization/},{cards:['Destiny HERO - Destroyer Phoenix Enforcer']},
          {cards:['Destiny HERO - Malicious','Destiny HERO - Denier']},{settle:true}]}
    ],
    expect:{
      monsters:['Xtra HERO Cross Crusader','Destiny HERO - Destroyer Phoenix Enforcer'],spells:[],
      hand:['Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Forbidden Droplet'],
      grave:['Vision HERO Faris','Vision HERO Increase','Vision HERO Vyon',
        'Destiny HERO - Malicious','Destiny HERO - Denier','Polymerization']
    }
    // Shadow Mist is face-up banished, not in the above GY. The API example does
    // not expose an expect key for banishment; assert manually during engine check.
  },
  {
    id:'hero-dpe-pop-return',deck:'hero',first:true,opponent:'branded',
    title:'Key trick: Phoenix Enforcer destroys itself and returns',
    hand:['Fusion Destiny','E - Emergency Call','Forbidden Droplet',
      'Mulcharmy Fuwalos','Elemental HERO Neos','Miracle Fusion'],
    oppHand:[...BRANDED_PASS,'Branded in White'],
    skipped:'PARKED: Fusion Destiny shuffles the HERO Deck. In this engine replay, the scripted T3 draw Miracle Fusion cannot be preserved by the supported initial stack; the actual draw is Polymerization.',
    steps:[
      // Check whether Fusion Destiny exposes choice of Fusion before separate
      // named Deck materials and whether the Deck prompt groups its two choices.
      {caption:'Use Fusion Destiny to bring out Phoenix Enforcer.',
        picks:[{act:/^Activate · Fusion Destiny/},{cards:['Destiny HERO - Destroyer Phoenix Enforcer']},
          {cards:['Destiny HERO - Malicious','Destiny HERO - Denier']},{settle:true}]},
      {caption:'Pass with Phoenix Enforcer ready.',
        picks:[{act:/^End turn/}]},
      // Important: do not settle between the opponent's CL1 search and our CL2.
      {caption:'They summon Aluber and use its search.',
        picks:[{act:/^Normal Summon · Aluber the Jester of Despia/,opp:true},
          {act:/Aluber the Jester of Despia/,opp:true}]},
      // Paper: destruction is non-targeting and the two picks are at resolution.
      // Verify whether the implementation asks one or two selection prompts.
      {caption:'Destroy Phoenix Enforcer and Aluber; the search still resolves.',
        picks:[{act:/Destiny HERO - Destroyer Phoenix Enforcer/},
          {cards:['Destiny HERO - Destroyer Phoenix Enforcer']},
          {cards:['Aluber the Jester of Despia']},
          {cards:['Branded Fusion'],opp:true}]},
      {caption:'Set up Phoenix Enforcer’s return next Standby Phase.',
        picks:[{act:/Destiny HERO - Destroyer Phoenix Enforcer/},{settle:true}]},
      // Engine verified: Standby selects DPE, then the GY card, then position.
      // The summon is a delayed result, not a new paper activation.
      // The full fixture is parked, preserving the exact source T3 draw expectation.
      {caption:'Bring Phoenix Enforcer back in your Standby Phase.',
        picks:[{act:/^End turn/,opp:true},{act:/Destiny HERO - Destroyer Phoenix Enforcer/},{cards:['Destiny HERO - Destroyer Phoenix Enforcer']},{pos:'Destiny HERO - Destroyer Phoenix Enforcer'},{settle:true}]}
    ],
    expect:{
      monsters:['Destiny HERO - Destroyer Phoenix Enforcer'],spells:[],
      hand:['E - Emergency Call','Forbidden Droplet','Mulcharmy Fuwalos',
        'Elemental HERO Neos','Miracle Fusion'],
      grave:['Fusion Destiny','Destiny HERO - Malicious','Destiny HERO - Denier']
    }
  },
  {
    id:'dtw-eldam-totem',deck:'dtw',first:true,opponent:'branded',
    title:'One card: Two little Typhoons make Totem Bird',
    hand:['Radiant Typhoon Eldam','Ash Blossom & Joyous Spring','Mulcharmy Fuwalos',
      'Graceful & Skull Dice','Infinite Impermanence'],
    oppHand:[...BRANDED_PASS],
    steps:[
      {caption:'Bring out Eldam while their back row is empty.',
        picks:[{act:/^Special Summon · Radiant Typhoon Eldam/}]},
      {caption:'Have Eldam find Swen.',
        picks:[{act:/Radiant Typhoon Eldam/},{cards:['Radiant Typhoon Swen']},{settle:true}]},
      {caption:'Bring out Swen without using your Normal Summon.',
        picks:[{act:/^Special Summon · Radiant Typhoon Swen/}]},
      {caption:'Have Swen find Radiant Typhoon Chant.',
        picks:[{act:/Radiant Typhoon Swen/},{cards:['Radiant Typhoon Chant']},{settle:true}]},
      // Both named WIND monsters become Totem Bird's materials.
      {caption:'Stack your two WIND monsters into Totem Bird.',
        picks:[{act:/^(?:Xyz Summon|Special Summon) · Totem Bird/},
          {cards:['Radiant Typhoon Eldam','Radiant Typhoon Swen']},{settle:true}]},
      // Actual engine option: Search 1 "Mystical Space Typhoon".
      {caption:'Use Chant to put Mystical Space Typhoon in hand.',
        picks:[{act:/^Activate · Radiant Typhoon Chant/},{act:/^Search 1 "Mystical Space Typhoon"$/},
          {cards:['Mystical Space Typhoon']},{settle:true}]}
    ],
    expect:{
      monsters:['Totem Bird'],spells:[],
      hand:['Ash Blossom & Joyous Spring','Mulcharmy Fuwalos','Graceful & Skull Dice',
        'Infinite Impermanence','Mystical Space Typhoon'],
      grave:['Radiant Typhoon Chant']
    }
    // Manually verify Eldam and Swen are attached, not in GY.
  },
  {
    id:'dtw-jokul-izuna-ripper',deck:'dtw',first:true,opponent:'branded',
    title:'Two cards: Jokul and Izuna leave Ripper armed',
    hand:['K9-66a Jokul','K9-17 Izuna','Ash Blossom & Joyous Spring',
      'Dark Time Wizard','Graceful & Skull Dice'],
    oppHand:[...BRANDED_PASS],
    steps:[
      // Izuna is the exact selected reveal partner.
      {caption:'Reveal Jokul and Izuna to summon them together.',
        picks:[{act:/^Activate · K9-66a Jokul/},{cards:['K9-17 Izuna']}]},
      {caption:'Send Lupis to the Graveyard with Izuna.',
        picks:[{act:/K9-17 Izuna/},{cards:['K9-ØØ Lupis']},{settle:true}]},
      {caption:'Stack Jokul and Izuna into the WIND Rank 5 Ripper.',
        picks:[{act:/^(?:Xyz Summon|Special Summon) · K9-17 "Ripper"/},
          {cards:['K9-66a Jokul','K9-17 Izuna']},{settle:true}]},
      // Detach Jokul exactly; retain Izuna. There is no optional Set branch here
      // because no opposing monster effect was activated during the fixture.
      {caption:'Detach Jokul to find Forced Release and keep one material.',
        picks:[{act:/^Activate · K9-17 "Ripper"/},{cards:['K9-66a Jokul']},
          {cards:['K9-X Forced Release']},{settle:true}]}
    ],
    expect:{
      monsters:['K9-17 "Ripper"'],spells:[],
      hand:['Ash Blossom & Joyous Spring','Dark Time Wizard','Graceful & Skull Dice','K9-X Forced Release'],
      grave:['K9-ØØ Lupis','K9-66a Jokul']
    }
    // Manually verify exactly one material remains, K9-17 Izuna.
  }
];

// PARKED: hero-dpe-pop-return remains above as a non-exported review object.
// DPE reached the actual ATK endpoint on T3, but the required Miracle Fusion
// draw did not. No engine changes or weaker expectation were used.
const out = translated.filter(({id})=>id!=='hero-dpe-pop-return');

// PARKED: dtw-wizard-exceed. Paper demonstration required a fixed successful
// Dark Time Wizard call. RELAY-479 says result cannot be fixed, so no route
// object is exported. Do not force heads, retry hidden attempts, or publish it.
// A fair randomized lesson exploring both branches would be a separate spec.

const parkedRoutes = translated.filter(({id})=>id==="hero-dpe-pop-return");

return {out, parked:parkedRoutes};
})();

export const parkedRoutes = [...batch0.parked, ...batch1.parked, ...batch2.parked, ...batch3.parked];
export default [...batch0.out, ...batch1.out, ...batch2.out, ...batch3.out];
