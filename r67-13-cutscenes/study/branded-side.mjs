// M3 Branded Study: side plans vs Toon, Blue-Eyes Primite and Kashtira for Kevy's CURRENT 15-card Side Deck.
// Content: ChatGPT, "CONTENT - Branded Study - Side plans.md" (3 Dec 2026 11:56 AEDT), transcribed word for word into data
// by Claude. Label kept: "Authored by ChatGPT - pending Seto/team fact check". Card codes: Claude, from decks.json.
export const SIDE_SOURCE='Authored by ChatGPT (3 Dec 2026) · pending Seto/team fact check · starting plans, not simulator results';
const NIB=27204311,BAN=24203749,ARR=4227096,EVE=15693423,TYP=14883228,RET=17751597,FUW=42141493,OGR=59438930,DRO=94145021;
// 3 Dec 22:30 (Kevy, live): new Side Deck. The six plans below were written for the OLD 15 (Nibiru x2, Bandit, Arrest,
// Evenly, Typhoon, Retribution), so the Study page hides them until dot writes plans for this list.
export const SIDE_CARDS=[[8267140,3],[10045474,3],[52038441,3],[NIB,3],[73642296,3]];
export const SIDE_PLANS_PENDING='Your Side Deck changed on 3 Dec (3 Cosmic Cyclone, 3 Infinite Impermanence, 3 Ghost Mourner, 3 Nibiru, 3 Ghost Belle). The side-in / side-out plans were written for your old 15, so they are hidden until new ones are written. The game plans below still apply.';
export const SIDE_INTRO='Six starting plans for Games 2–3. Use one row from the list; don’t stack two rows. Every card you bring in replaces one you take out. The Extra Deck stays untouched. “Going first” and “going second” mean the turn order for the next game.';
export const MATCHUPS=[
 {id:'toon',name:'Toon',deck:'Ink Riot / Toons (2026)',plans:[
  {turn:'first',headline:'Stop the search or hit the Field Spell.',
   io:[['in',ARR,2,'Set it after setting up; chain it to Toon Bookmark or Toon Table of Contents to stop the add from Deck.'],
       ['in',TYP,2,'Set it to threaten Perfect Toon World or Toon Kingdom; look for Toon Bookmark in the Graveyard before counting on destruction.'],
       ['out',FUW,3,'Your own board makes it harder to activate, and it draws for Deck/Extra Deck summons, not summons from hand.'],
       ['out',OGR,1,'It can’t answer a Spell simply being played for the first time; keep two for effects that meet its timing.']]},
  {turn:'second',headline:'Choose the breaker that matches the board.',
   io:[['in',BAN,2,'When two opposing monsters are available to tribute, take both without targeting or destroying them. The Field Spell itself stays.'],
       ['in',EVE,2,'Against a field with monsters and back row, make them choose what to lose face-down rather than trying to destroy it.'],
       ['in',TYP,1,'Use it from hand only if they have at least two Spells/Traps and you have none; otherwise it must be Set before a later turn.'],
       ['out',FUW,3,'Give these slots to cards that can answer a board already in play; Fuwalos can still draw against versions with more Deck summons.'],
       ['out',OGR,2,'Once a threat has resolved, Ogre needs another qualifying activation; keep one for an already face-up engine card.']]}]},
 {id:'blueeyes',name:'Blue-Eyes Primite',deck:'Azure Sovereign',plans:[
  {turn:'first',headline:'Build first, then hold interruption.',
   io:[['in',NIB,2,'It punishes a long line once they have Normal or Special Summoned at least five monsters that turn; use it only if losing your own face-up monsters is worth the trade.'],
       ['in',ARR,1,'It can stop the add on Primite Lordly Lode’s activation; it can’t stop Maiden placing True Light directly on the field.'],
       ['in',RET,1,'Use it against an eligible effect that includes a Special Summon, such as Maiden’s Graveyard summon, if you can return one eligible face-up Fusion or two eligible Fusions from your Graveyard to the Extra Deck.'],
       ['out',FUW,3,'It needs an empty field to activate, so it usually won’t be live after you set up your first-turn board.'],
       ['out',OGR,1,'Destroying an effect monster isn’t general negation; keep two for useful timing windows rather than expecting every effect to stop.']]},
  {turn:'second',headline:'Interrupt early, then answer what survives.',
   io:[['in',NIB,2,'If they reach five Normal/Special Summoned monsters on their first turn, use a legal Main Phase window before they establish an answer, if possible.'],
       ['in',BAN,2,'If they leave two tributeable bodies, remove both without targeting; plan to use your Normal Summon on Bandit instead of Aluber.'],
       ['in',EVE,1,'Use on a wide board with back row when reducing the field matters more than attacking that turn.'],
       ['out',FUW,2,'Keep one for their Deck/Extra Deck summons, but make room for cards that can help after their board is built.'],
       ['out',OGR,2,'Keep one for a good on-field activation; the tribute and banish options do not require you to wait for one.'],
       ['out',DRO,1,'It comes after a qualifying add; it doesn’t stop cards being placed or Set straight from Deck, and does little against a board that’s already set up.']]}]},
 {id:'kashtira',name:'Kashtira',deck:'Sealed Horizon',plans:[
  {turn:'first',headline:'Deny the search and keep Birth off the board.',
   io:[['in',ARR,2,'Chain it to the search effect of Unicorn or Fenrir to stop the add; it doesn’t stop their summons from hand.'],
       ['in',TYP,2,'Set it to remove a face-up Kashtira Birth and cut off its ongoing support; it can’t target a monster.'],
       ['out',FUW,3,'The first Fenrir or Unicorn can come from the hand, and Fuwalos cannot be activated with your board up.'],
       ['out',OGR,1,'Destroying the searcher can take away its body, but an already-activated monster search can still resolve.']]},
  {turn:'second',headline:'Clear the cards your engine needs space to play through.',
   io:[['in',BAN,2,'If both Shangri-Ira and another tributeable monster are up, this can remove both without destruction and release that Shangri-Ira’s zone locks.'],
       ['in',EVE,3,'Take it into the Battle Phase on an empty field against a wide board, then build in Main Phase 2. They may choose to keep Shangri-Ira or another threat.'],
       ['out',FUW,3,'The hand summons of Unicorn and Fenrir don’t give draws; this version of the plan prioritizes clearing an established board.'],
       ['out',OGR,2,'It doesn’t undo an already-resolved search; keep one copy instead of relying on destruction alone.']]}]}];
export const SIDE_REMINDERS=[
 ['Arrest stops your searches too.','A Set copy flipped on their turn lasts through the end of your next turn. Drawing is allowed. Don’t flip it if you’ll need your own Deck adds more than they do.'],
 ['Bandit and Evenly are often different plans.','Bandit’s special Tribute Summon procedure needs you to control no monsters and normally needs two tributes total, from your hand and/or their field; it uses your Normal Summon. Evenly first often leaves them only one card, so you may need a monster in hand for the other tribute. Bandit first puts a card on your field, so you can’t activate Evenly from hand while it remains.'],
 ['Nibiru counts monsters, not summon events.','It can tribute your own face-up monsters. If it gives them a Token, don’t count on Evenly to banish that Token face-down. Use Evenly at Battle Phase end; even with an otherwise empty field, a resolving Evenly normally leaves them one card. They choose which legal cards to keep.']];
