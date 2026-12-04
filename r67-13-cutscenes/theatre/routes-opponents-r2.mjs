// Authored by ChatGPT - pending Seto/team fact check
export const OPP_T1 = [
  {
    id: 'opp-mikanko-t1-01',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Noble Twins leaves two Mikanko and Spiritwalk',
    hand: [ 'Mikanko Shinbu - Noble Twins', 'Mikanko Fire Dance', 'Forbidden Droplet', 'Cosmic Cyclone', 'Hu-Li the Jewel Mikanko' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Use Noble Twins to send Sanaki and Set Mikanko Spiritwalk.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Shinbu - Noble Twins/i },
          { cards: [ 'Sanaki the Mikanko Devotee' ] },
          { yes: true },
          { cards: [ 'Mikanko Spiritwalk' ] }
        ]
      },
      {
        caption: 'Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i }, { cards: [ 'Sanaki the Mikanko Devotee' ] } ]
      },
      {
        caption: 'Use Sanaki to summon Hu-Li the Jewel Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i }, { cards: [ 'Hu-Li the Jewel Mikanko' ] }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sanaki the Mikanko Devotee', 'Hu-Li the Jewel Mikanko' ], spells: [ 'Mikanko Fire Dance', 'Mikanko Spiritwalk' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-01-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Banish Hu-Li before trying to target Spiritwalk',
    hand: [
      'Cosmic Cyclone',
      'Branded Fusion',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Nadir Servant'
    ],
    oppHand: [ 'Mikanko Shinbu - Noble Twins', 'Mikanko Fire Dance', 'Forbidden Droplet', 'Cosmic Cyclone', 'Hu-Li the Jewel Mikanko' ],
    steps: [
      {
        caption: 'Opponent: Use Noble Twins to send Sanaki and Set Mikanko Spiritwalk.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Shinbu - Noble Twins/i, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true },
          { yes: true, opp: true },
          { cards: [ 'Mikanko Spiritwalk' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i, opp: true }, { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true } ]
      },
      {
        caption: 'Opponent: Use Sanaki to summon Hu-Li the Jewel Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i, opp: true }, { cards: [ 'Hu-Li the Jewel Mikanko' ], opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Use Branded Fusion for Lubellion.',
        picks: [
          { act: /^(?:Activate|Chain) · Branded Fusion/ },
          { cards: [ 'Lubellion the Searing Dragon' ], from: 64 },
          { cards: [ 'Fallen of the White Dragon', 'Aluber the Jester of Despia' ], from: 1 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Defence$/i }
        ]
      },
      {
        caption: 'Discard Ogre and make Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Lubellion the Searing Dragon/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Lubellion the Searing Dragon', 'Fallen of the White Dragon' ] },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Send Titaniklad and banish Hu-Li the Jewel Mikanko with Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/ },
          { cards: [ 'Titaniklad the Ash Dragon' ], from: 64 },
          { cards: [ 'Hu-Li the Jewel Mikanko' ], from: 4 },
          { settle: true }
        ]
      },
      {
        caption: 'Banish Mikanko Spiritwalk with Cosmic Cyclone.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Cosmic Cyclone/ },
          { cards: [ 'Mikanko Spiritwalk' ], from: 8 },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [ 'Sanaki the Mikanko Devotee' ], spells: [ 'Mikanko Fire Dance' ] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-mikanko-t1-02',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Uzuhime and Set Droplet keep two different threats',
    hand: [ 'Mikanko Shinbu - Noble Twins', 'Preparation of Rites', 'Forbidden Droplet', 'Cosmic Cyclone', 'Lightning Storm' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Use Noble Twins to send Sanaki and Set Mikanko Fire Dance.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Shinbu - Noble Twins/i },
          { cards: [ 'Sanaki the Mikanko Devotee' ] },
          { yes: true },
          { cards: [ 'Mikanko Fire Dance' ] }
        ]
      },
      {
        caption: 'Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i }, { cards: [ 'Sanaki the Mikanko Devotee' ] } ]
      },
      {
        caption: 'Use Sanaki to summon Ha-Re the Sword Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i }, { cards: [ 'Ha-Re the Sword Mikanko' ] }, { idle: true } ]
      },
      {
        caption: 'Overlay Sanaki and Ha-Re for Uzuhime in Attack Position.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Uzuhime the Manifested Mikanko/i },
          { cards: [ 'Sanaki the Mikanko Devotee', 'Ha-Re the Sword Mikanko' ] }
        ]
      },
      {
        caption: 'Use Uzuhime to add Double-Edged Sword.',
        picks: [ { act: /Uzuhime the Manifested Mikanko/i }, { cards: [ 'Double-Edged Sword' ] } ]
      },
      {
        caption: 'Set Forbidden Droplet for the opponent’s turn.',
        picks: [ { act: /^Set · Forbidden Droplet/ }, { act: /^Your Spell \/ Trap zone 4$/ }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Uzuhime the Manifested Mikanko' ], spells: [ 'Forbidden Droplet' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-02-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Use the Xyz as Fusion material instead of attacking it',
    hand: [
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion',
      'Nadir Servant'
    ],
    oppHand: [ 'Mikanko Shinbu - Noble Twins', 'Preparation of Rites', 'Forbidden Droplet', 'Cosmic Cyclone', 'Lightning Storm' ],
    steps: [
      {
        caption: 'Opponent: Use Noble Twins to send Sanaki and Set Mikanko Fire Dance.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Shinbu - Noble Twins/i, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true },
          { yes: true, opp: true },
          { cards: [ 'Mikanko Fire Dance' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i, opp: true }, { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true } ]
      },
      {
        caption: 'Opponent: Use Sanaki to summon Ha-Re the Sword Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i, opp: true }, { cards: [ 'Ha-Re the Sword Mikanko' ], opp: true } ]
      },
      {
        caption: 'Opponent: Overlay Sanaki and Ha-Re for Uzuhime in Attack Position.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Uzuhime the Manifested Mikanko/i, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee', 'Ha-Re the Sword Mikanko' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Uzuhime to add Double-Edged Sword.',
        picks: [ { act: /Uzuhime the Manifested Mikanko/i, opp: true }, { cards: [ 'Double-Edged Sword' ], opp: true } ]
      },
      {
        caption: 'Opponent: Set Forbidden Droplet for the opponent’s turn.',
        picks: [ { act: /^Set · Forbidden Droplet/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Uzuhime the Manifested Mikanko.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Uzuhime the Manifested Mikanko' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Forbidden Droplet' ] }
  },
  {
    id: 'opp-mikanko-t1-03',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Hu-Li with Arabesque and Spiritwalk',
    hand: [
      'Hu-Li the Jewel Mikanko',
      'Mikanko Water Arabesque',
      'Forbidden Droplet',
      'Cosmic Cyclone',
      'Jizukiru, the Star Destroying Kaiju'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Hu-Li the Jewel Mikanko.', picks: [ { act: /^Normal Summon\s*·\s*Hu-Li the Jewel Mikanko/i } ] },
      {
        caption: 'Equip Mikanko Water Arabesque to Hu-Li the Jewel Mikanko.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Water Arabesque/i }, { cards: [ 'Hu-Li the Jewel Mikanko' ] }, { settle: true } ]
      },
      {
        caption: 'Find Mikanko Spiritwalk with Hu-Li.',
        picks: [ { act: /Hu-Li the Jewel Mikanko/i }, { cards: [ 'Mikanko Spiritwalk' ] }, { idle: true } ]
      },
      { caption: 'Set Mikanko Spiritwalk for their turn.', picks: [ { act: /^Set\s*·\s*Mikanko Spiritwalk/i }, { idle: true } ] }
    ],
    expect: { monsters: [ 'Hu-Li the Jewel Mikanko' ], spells: [ 'Mikanko Water Arabesque', 'Mikanko Spiritwalk' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-03-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Use Cartesia and Hu-Li without targeting',
    hand: [
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Blazing Cartesia, the Virtuous',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Fallen of Albaz'
    ],
    oppHand: [
      'Hu-Li the Jewel Mikanko',
      'Mikanko Water Arabesque',
      'Forbidden Droplet',
      'Cosmic Cyclone',
      'Jizukiru, the Star Destroying Kaiju'
    ],
    steps: [
      {
        caption: 'Opponent: Normal Summon Hu-Li the Jewel Mikanko.',
        picks: [ { act: /^Normal Summon\s*·\s*Hu-Li the Jewel Mikanko/i, opp: true } ]
      },
      {
        caption: 'Opponent: Equip Mikanko Water Arabesque to Hu-Li the Jewel Mikanko.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Water Arabesque/i, opp: true },
          { cards: [ 'Hu-Li the Jewel Mikanko' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Find Mikanko Spiritwalk with Hu-Li.',
        picks: [ { act: /Hu-Li the Jewel Mikanko/i, opp: true }, { cards: [ 'Mikanko Spiritwalk' ], opp: true } ]
      },
      { caption: 'Opponent: Set Mikanko Spiritwalk for their turn.', picks: [ { act: /^Set\s*·\s*Mikanko Spiritwalk/i, opp: true } ] },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Blazing Cartesia, the Virtuous.',
        picks: [ { act: /^Normal Summon · Blazing Cartesia, the Virtuous/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Use Super Poly to make Mixousia the Confounder.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mixousia the Confounder' ], from: 64 },
          { cards: [ 'Blazing Cartesia, the Virtuous', 'Hu-Li the Jewel Mikanko' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mixousia the Confounder' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Mikanko Spiritwalk' ] }
  },
  {
    id: 'opp-mikanko-t1-04',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Hu-Li with Mayowashidori and Spiritwalk',
    hand: [
      'Hu-Li the Jewel Mikanko',
      'Mikanko Dance - Mayowashidori',
      'Forbidden Droplet',
      'Cosmic Cyclone',
      'Jizukiru, the Star Destroying Kaiju'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Hu-Li the Jewel Mikanko.', picks: [ { act: /^Normal Summon\s*·\s*Hu-Li the Jewel Mikanko/i } ] },
      {
        caption: 'Equip Mikanko Dance - Mayowashidori to Hu-Li the Jewel Mikanko.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Dance - Mayowashidori/i }, { cards: [ 'Hu-Li the Jewel Mikanko' ] }, { settle: true } ]
      },
      {
        caption: 'Find Mikanko Spiritwalk with Hu-Li.',
        picks: [ { act: /Hu-Li the Jewel Mikanko/i }, { cards: [ 'Mikanko Spiritwalk' ] }, { idle: true } ]
      },
      { caption: 'Set Mikanko Spiritwalk for their turn.', picks: [ { act: /^Set\s*·\s*Mikanko Spiritwalk/i }, { idle: true } ] }
    ],
    expect: { monsters: [ 'Hu-Li the Jewel Mikanko' ], spells: [ 'Mikanko Dance - Mayowashidori', 'Mikanko Spiritwalk' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-04-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Mirrorjade banishes through both protection effects',
    hand: [
      'Branded Fusion',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Fallen of Albaz',
      'Ash Blossom & Joyous Spring',
      'Nadir Servant'
    ],
    oppHand: [
      'Hu-Li the Jewel Mikanko',
      'Mikanko Dance - Mayowashidori',
      'Forbidden Droplet',
      'Cosmic Cyclone',
      'Jizukiru, the Star Destroying Kaiju'
    ],
    steps: [
      {
        caption: 'Opponent: Normal Summon Hu-Li the Jewel Mikanko.',
        picks: [ { act: /^Normal Summon\s*·\s*Hu-Li the Jewel Mikanko/i, opp: true } ]
      },
      {
        caption: 'Opponent: Equip Mikanko Dance - Mayowashidori to Hu-Li the Jewel Mikanko.',
        picks: [
          { act: /^Activate\s*·\s*Mikanko Dance - Mayowashidori/i, opp: true },
          { cards: [ 'Hu-Li the Jewel Mikanko' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Find Mikanko Spiritwalk with Hu-Li.',
        picks: [ { act: /Hu-Li the Jewel Mikanko/i, opp: true }, { cards: [ 'Mikanko Spiritwalk' ], opp: true } ]
      },
      { caption: 'Opponent: Set Mikanko Spiritwalk for their turn.', picks: [ { act: /^Set\s*·\s*Mikanko Spiritwalk/i, opp: true } ] },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Use Branded Fusion for Lubellion.',
        picks: [
          { act: /^(?:Activate|Chain) · Branded Fusion/ },
          { cards: [ 'Lubellion the Searing Dragon' ], from: 64 },
          { cards: [ 'Fallen of the White Dragon', 'Aluber the Jester of Despia' ], from: 1 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Defence$/i }
        ]
      },
      {
        caption: 'Discard Ogre and make Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Lubellion the Searing Dragon/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Lubellion the Searing Dragon', 'Fallen of the White Dragon' ] },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Send Titaniklad and banish Hu-Li the Jewel Mikanko with Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/ },
          { cards: [ 'Titaniklad the Ash Dragon' ], from: 64 },
          { cards: [ 'Hu-Li the Jewel Mikanko' ], from: 4 },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Mikanko Spiritwalk' ] }
  },
  {
    id: 'opp-mikanko-t1-05',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Ohime sets up two different equipped Mikanko',
    hand: [ 'Ohime the Manifested Mikanko', 'Mikanko Fire Dance', 'Mikanko Dance - Mayowashidori', 'Forbidden Droplet', 'Cosmic Cyclone' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Reveal Ohime to add and discard Sanaki.',
        picks: [
          { act: /^Activate\s*·\s*Ohime the Manifested Mikanko/i },
          { cards: [ 'Sanaki the Mikanko Devotee' ] },
          { cards: [ 'Sanaki the Mikanko Devotee' ] }
        ]
      },
      {
        caption: 'Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i }, { cards: [ 'Sanaki the Mikanko Devotee' ] } ]
      },
      {
        caption: 'Use Sanaki to summon Ha-Re the Sword Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i }, { cards: [ 'Ha-Re the Sword Mikanko' ] }, { idle: true } ]
      },
      {
        caption: 'Equip Ha-Re with Mayowashidori.',
        picks: [ { act: /^(?:Activate|Chain) · Mikanko Dance - Mayowashidori/ }, { cards: [ 'Ha-Re the Sword Mikanko' ], from: 4 } ]
      },
      {
        caption: 'Ha-Re finds an Equip Spell for later.',
        picks: [
          { act: /^(?:Activate|Chain) · Ha-Re the Sword Mikanko/ },
          { cards: [ 'Mikanko Water Arabesque' ], from: 1 },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Sanaki the Mikanko Devotee', 'Ha-Re the Sword Mikanko' ],
      spells: [ 'Mikanko Fire Dance', 'Mikanko Dance - Mayowashidori' ]
    },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-05-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Take Ha-Re as material, then remove Fire Dance',
    hand: [
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Blazing Cartesia, the Virtuous',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Fallen of Albaz'
    ],
    oppHand: [ 'Ohime the Manifested Mikanko', 'Mikanko Fire Dance', 'Mikanko Dance - Mayowashidori', 'Forbidden Droplet', 'Cosmic Cyclone' ],
    steps: [
      {
        caption: 'Opponent: Reveal Ohime to add and discard Sanaki.',
        picks: [
          { act: /^Activate\s*·\s*Ohime the Manifested Mikanko/i, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i, opp: true }, { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true } ]
      },
      {
        caption: 'Opponent: Use Sanaki to summon Ha-Re the Sword Mikanko from the Deck.',
        picks: [ { act: /Sanaki the Mikanko Devotee/i, opp: true }, { cards: [ 'Ha-Re the Sword Mikanko' ], opp: true } ]
      },
      {
        caption: 'Opponent: Equip Ha-Re with Mayowashidori.',
        picks: [
          { act: /^(?:Activate|Chain) · Mikanko Dance - Mayowashidori/, opp: true },
          { cards: [ 'Ha-Re the Sword Mikanko' ], from: 4, opp: true }
        ]
      },
      {
        caption: 'Opponent: Ha-Re finds an Equip Spell for later.',
        picks: [
          { act: /^(?:Activate|Chain) · Ha-Re the Sword Mikanko/, opp: true },
          { cards: [ 'Mikanko Water Arabesque' ], from: 1, opp: true },
          { settle: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Blazing Cartesia, the Virtuous.',
        picks: [ { act: /^Normal Summon · Blazing Cartesia, the Virtuous/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Use Super Poly to make Mixousia the Confounder.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mixousia the Confounder' ], from: 64 },
          { cards: [ 'Blazing Cartesia, the Virtuous', 'Ha-Re the Sword Mikanko' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Send Dark Dragon as cost to destroy Mikanko Fire Dance.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · The Fallen & The Virtuous/ },
          { act: /Destroy/i },
          { cards: [ 'Ecclesia and the Dark Dragon' ], from: 64 },
          { cards: [ 'Mikanko Fire Dance' ] },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mixousia the Confounder' ], spells: [] },
    oppExpect: { monsters: [ 'Sanaki the Mikanko Devotee' ], spells: [] }
  },
  {
    id: 'opp-mikanko-t1-06',
    deck: 'mikanko',
    first: true,
    opponent: 'branded',
    title: 'Fortune Tune and a Set Cosmic',
    hand: [ 'Ohime the Manifested Mikanko', 'Mikanko Fire Dance', 'Ha-Re the Sword Mikanko', 'Cosmic Cyclone', 'Forbidden Droplet' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Reveal Ohime to add and discard Sanaki.',
        picks: [
          { act: /^Activate\s*·\s*Ohime the Manifested Mikanko/i },
          { cards: [ 'Sanaki the Mikanko Devotee' ] },
          { cards: [ 'Sanaki the Mikanko Devotee' ] }
        ]
      },
      {
        caption: 'Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i }, { cards: [ 'Sanaki the Mikanko Devotee' ] } ]
      },
      { caption: 'Decline Sanaki’s Deck summon to keep other Extra Deck choices open.', picks: [ { yes: false }, { settle: true } ] },
      {
        caption: 'Normal Summon Ha-Re the Sword Mikanko.',
        picks: [ { act: /^Normal Summon · Ha-Re the Sword Mikanko/ }, { act: /^Your Monster zone 4$/ } ]
      },
      {
        caption: 'Overlay Sanaki and Ha-Re for Fortune Tune.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Number 49: Fortune Tune/ },
          { cards: [ 'Sanaki the Mikanko Devotee', 'Ha-Re the Sword Mikanko' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Defence$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Set Cosmic Cyclone for the opponent’s turn.',
        picks: [ { act: /^Set · Cosmic Cyclone/ }, { act: /^Your Spell \/ Trap zone 4$/ }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Number 49: Fortune Tune' ], spells: [ 'Cosmic Cyclone' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-mikanko-t1-06-break',
    deck: 'branded',
    first: false,
    opponent: 'mikanko',
    title: 'Use Fortune Tune as material without targeting',
    hand: [
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion',
      'Nadir Servant'
    ],
    oppHand: [ 'Ohime the Manifested Mikanko', 'Mikanko Fire Dance', 'Ha-Re the Sword Mikanko', 'Cosmic Cyclone', 'Forbidden Droplet' ],
    steps: [
      {
        caption: 'Opponent: Reveal Ohime to add and discard Sanaki.',
        picks: [
          { act: /^Activate\s*·\s*Ohime the Manifested Mikanko/i, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Fire Dance to summon and equip Sanaki.',
        picks: [ { act: /^Activate\s*·\s*Mikanko Fire Dance/i, opp: true }, { cards: [ 'Sanaki the Mikanko Devotee' ], opp: true } ]
      },
      {
        caption: 'Opponent: Decline Sanaki’s Deck summon to keep other Extra Deck choices open.',
        picks: [ { yes: false, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Normal Summon Ha-Re the Sword Mikanko.',
        picks: [ { act: /^Normal Summon · Ha-Re the Sword Mikanko/, opp: true }, { act: /^Your Monster zone 4$/, opp: true } ]
      },
      {
        caption: 'Opponent: Overlay Sanaki and Ha-Re for Fortune Tune.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Number 49: Fortune Tune/, opp: true },
          { cards: [ 'Sanaki the Mikanko Devotee', 'Ha-Re the Sword Mikanko' ], from: 4, opp: true },
          { act: /^Your Monster zone 3$/, opp: true },
          { act: /^Face-up Defence$/i, opp: true }
        ]
      },
      {
        caption: 'Opponent: Set Cosmic Cyclone for the opponent’s turn.',
        picks: [ { act: /^Set · Cosmic Cyclone/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Number 49: Fortune Tune.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Number 49: Fortune Tune' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Cosmic Cyclone' ] }
  },
  {
    id: 'opp-sky-t1-01',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Zero with Widow Anchor and Imperm',
    hand: [
      'Sky Striker Mobilize - Engage!',
      'Ash Blossom & Joyous Spring',
      'Droll & Lock Bird',
      'Infinite Impermanence',
      'Forbidden Droplet'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Use Engage to find Hornet Drones.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i },
          { cards: [ 'Sky Striker Mecha - Hornet Drones' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Make a Sky Striker Ace Token with Hornet Drones.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha - Hornet Drones/i }, { settle: true } ]
      },
      {
        caption: 'Link your token into Kagari and clear the main zones.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Kagari/i },
          { cards: [ 'Sky Striker Ace Token' ] }
        ]
      },
      {
        caption: 'Kagari picks up Engage from the Graveyard.',
        picks: [ { act: /Sky Striker Ace - Kagari/i }, { cards: [ 'Sky Striker Mobilize - Engage!' ] }, { settle: true } ]
      },
      {
        caption: 'Use Engage again to find Roze.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i }, { cards: [ 'Sky Striker Ace - Roze' ] }, { settle: true } ]
      },
      {
        caption: 'Link Kagari into Shizuku to trigger Roze.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Shizuku/i },
          { cards: [ 'Sky Striker Ace - Kagari' ] }
        ]
      },
      { caption: 'Roze joins Shizuku as the second Ace.', picks: [ { act: /Sky Striker Ace - Roze/i }, { settle: true } ] },
      {
        caption: 'Use both Aces to make Ace = Zero.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace = Zero/i },
          { cards: [ 'Sky Striker Ace - Shizuku', 'Sky Striker Ace - Roze' ] }
        ]
      },
      {
        caption: 'Zero searches Widow Anchor for their turn.',
        picks: [ { act: /Sky Striker Ace = Zero/i }, { cards: [ 'Sky Striker Mecha - Widow Anchor' ] }, { settle: true } ]
      },
      {
        caption: 'Set Widow Anchor with your main zones empty.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i }, { idle: true } ]
      },
      {
        caption: 'Set Infinite Impermanence while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sky Striker Ace = Zero' ], spells: [ 'Sky Striker Mecha - Widow Anchor', 'Infinite Impermanence' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-01-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Remove the known Anchor and fuse through Imperm',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous'
    ],
    oppHand: [
      'Sky Striker Mobilize - Engage!',
      'Ash Blossom & Joyous Spring',
      'Droll & Lock Bird',
      'Infinite Impermanence',
      'Forbidden Droplet'
    ],
    steps: [
      {
        caption: 'Opponent: Use Engage to find Hornet Drones.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i, opp: true },
          { cards: [ 'Sky Striker Mecha - Hornet Drones' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Make a Sky Striker Ace Token with Hornet Drones.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha - Hornet Drones/i, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Link their token into Kagari and clear the main zones.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Kagari/i, opp: true },
          { cards: [ 'Sky Striker Ace Token' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Kagari picks up Engage from the Graveyard.',
        picks: [
          { act: /Sky Striker Ace - Kagari/i, opp: true },
          { cards: [ 'Sky Striker Mobilize - Engage!' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Use Engage again to find Roze.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i, opp: true },
          { cards: [ 'Sky Striker Ace - Roze' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Link Kagari into Shizuku to trigger Roze.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace - Shizuku/i, opp: true },
          { cards: [ 'Sky Striker Ace - Kagari' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Roze joins Shizuku as the second Ace.',
        picks: [ { act: /Sky Striker Ace - Roze/i, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Use both Aces to make Ace = Zero.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Sky Striker Ace = Zero/i, opp: true },
          { cards: [ 'Sky Striker Ace - Shizuku', 'Sky Striker Ace - Roze' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Zero searches Widow Anchor for their turn.',
        picks: [
          { act: /Sky Striker Ace = Zero/i, opp: true },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Set Widow Anchor with their main zones empty.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i, opp: true } ]
      },
      {
        caption: 'Opponent: Set Infinite Impermanence while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Sky Striker Mecha - Widow Anchor with Cosmic Cyclone.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Cosmic Cyclone/ },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ], from: 8 },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ }, { yes: false } ]
      },
      {
        caption: 'Let their Set Infinite Impermanence resolve on original Albaz.',
        picks: [
          { act: /^(?:Activate|Chain) · Infinite Impermanence/, opp: true },
          { cards: [ 'Fallen of Albaz' ], from: 4, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Super Poly to make Mirrorjade the Iceblade Dragon.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Fallen of Albaz', 'Sky Striker Ace = Zero' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-sky-t1-02',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Zero leaves Shark Cannon to pressure the Graveyard',
    hand: [ 'Sky Striker Ace - Raye', 'Sky Striker Ace - Roze', 'Ash Blossom & Joyous Spring', 'Droll & Lock Bird', 'Infinite Impermanence' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Sky Striker Ace - Raye.', picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i } ] },
      { caption: 'Use Roze to put your second Ace on field.', picks: [ { act: /Sky Striker Ace - Roze/i }, { settle: true } ] },
      {
        caption: 'Link Summon Sky Striker Ace = Zero with Sky Striker Ace - Raye and Sky Striker Ace - Roze.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace = Zero/i },
          { cards: [ 'Sky Striker Ace - Raye', 'Sky Striker Ace - Roze' ] }
        ]
      },
      {
        caption: 'Use Zero to get a Widow Anchor from your Deck.',
        picks: [ { act: /Sky Striker Ace = Zero/i }, { cards: [ 'Sky Striker Mecha - Shark Cannon' ], from: 1 }, { idle: true } ]
      },
      {
        caption: 'Set Sky Striker Mecha - Shark Cannon while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Shark Cannon/i }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sky Striker Ace = Zero' ], spells: [ 'Sky Striker Mecha - Shark Cannon' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-02-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Use the Link without putting a second starter in the Graveyard',
    hand: [
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion',
      'Nadir Servant'
    ],
    oppHand: [ 'Sky Striker Ace - Raye', 'Sky Striker Ace - Roze', 'Ash Blossom & Joyous Spring', 'Droll & Lock Bird', 'Infinite Impermanence' ],
    steps: [
      {
        caption: 'Opponent: Normal Summon Sky Striker Ace - Raye.',
        picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use Roze to put their second Ace on field.',
        picks: [ { act: /Sky Striker Ace - Roze/i, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace = Zero with Sky Striker Ace - Raye and Sky Striker Ace - Roze.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace = Zero/i, opp: true },
          { cards: [ 'Sky Striker Ace - Raye', 'Sky Striker Ace - Roze' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Zero to get a Widow Anchor from their Deck.',
        picks: [ { act: /Sky Striker Ace = Zero/i, opp: true }, { cards: [ 'Sky Striker Mecha - Shark Cannon' ], from: 1, opp: true } ]
      },
      {
        caption: 'Opponent: Set Sky Striker Mecha - Shark Cannon while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Shark Cannon/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Sky Striker Ace = Zero.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Sky Striker Ace = Zero' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Sky Striker Mecha - Shark Cannon' ] }
  },
  {
    id: 'opp-sky-t1-03',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Shizuku plus Imperm as a short opening',
    hand: [ 'Reinforcement of the Army', 'Infinite Impermanence', 'Droll & Lock Bird', 'Forbidden Droplet', 'Upstart Goblin' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Activate Reinforcement of the Army to get Raye.',
        picks: [ { act: /^Activate\s*·\s*Reinforcement of the Army/i }, { cards: [ 'Sky Striker Ace - Raye' ] }, { settle: true } ]
      },
      { caption: 'Normal Summon Sky Striker Ace - Raye.', picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i } ] },
      {
        caption: 'Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Raye.',
        picks: [ { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i }, { cards: [ 'Sky Striker Ace - Raye' ] } ]
      },
      {
        caption: 'Set Infinite Impermanence while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sky Striker Ace - Shizuku' ], spells: [ 'Infinite Impermanence' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-03-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Imperm cannot stop Super Poly from using Albaz and Shizuku',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Nadir Servant'
    ],
    oppHand: [ 'Reinforcement of the Army', 'Infinite Impermanence', 'Droll & Lock Bird', 'Forbidden Droplet', 'Upstart Goblin' ],
    steps: [
      {
        caption: 'Opponent: Activate Reinforcement of the Army to get Raye.',
        picks: [
          { act: /^Activate\s*·\s*Reinforcement of the Army/i, opp: true },
          { cards: [ 'Sky Striker Ace - Raye' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Normal Summon Sky Striker Ace - Raye.',
        picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i, opp: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Raye.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i, opp: true },
          { cards: [ 'Sky Striker Ace - Raye' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Set Infinite Impermanence while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ }, { yes: false } ]
      },
      {
        caption: 'Let their Set Infinite Impermanence resolve on original Albaz.',
        picks: [
          { act: /^(?:Activate|Chain) · Infinite Impermanence/, opp: true },
          { cards: [ 'Fallen of Albaz' ], from: 4, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Super Poly to make Mirrorjade the Iceblade Dragon.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Fallen of Albaz', 'Sky Striker Ace - Shizuku' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [] }
  },
  {
    id: 'opp-sky-t1-04',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Shizuku with both Set negates',
    hand: [
      'Sky Striker Mecha - Hornet Drones',
      'Sky Striker Mecha - Widow Anchor',
      'Infinite Impermanence',
      'Ash Blossom & Joyous Spring',
      'Droll & Lock Bird'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Activate Hornet Drones with the Main Monster Zones empty.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha - Hornet Drones/i }, { settle: true } ]
      },
      {
        caption: 'Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace Token.',
        picks: [ { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i }, { cards: [ 'Sky Striker Ace Token' ] } ]
      },
      {
        caption: 'Set Sky Striker Mecha - Widow Anchor while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i }, { idle: true } ]
      },
      {
        caption: 'Set Infinite Impermanence while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sky Striker Ace - Shizuku' ], spells: [ 'Sky Striker Mecha - Widow Anchor', 'Infinite Impermanence' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-04-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Make Set Anchor commit before taking Shizuku',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous'
    ],
    oppHand: [
      'Sky Striker Mecha - Hornet Drones',
      'Sky Striker Mecha - Widow Anchor',
      'Infinite Impermanence',
      'Ash Blossom & Joyous Spring',
      'Droll & Lock Bird'
    ],
    steps: [
      {
        caption: 'Opponent: Activate Hornet Drones with the Main Monster Zones empty.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha - Hornet Drones/i, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace Token.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i, opp: true },
          { cards: [ 'Sky Striker Ace Token' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Set Sky Striker Mecha - Widow Anchor while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i, opp: true } ]
      },
      {
        caption: 'Opponent: Set Infinite Impermanence while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Infinite Impermanence/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Sky Striker Mecha - Widow Anchor with Cosmic Cyclone.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Cosmic Cyclone/ },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ], from: 8 },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ }, { yes: false } ]
      },
      {
        caption: 'Let their Set Infinite Impermanence resolve on original Albaz.',
        picks: [
          { act: /^(?:Activate|Chain) · Infinite Impermanence/, opp: true },
          { cards: [ 'Fallen of Albaz' ], from: 4, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Super Poly to make Mirrorjade the Iceblade Dragon.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Fallen of Albaz', 'Sky Striker Ace - Shizuku' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-sky-t1-05',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Multirole, Shizuku and Widow Anchor',
    hand: [
      'Sky Striker Ace - Raye',
      'Sky Striker Mecha Modules - Multirole',
      'Sky Striker Mobilize - Linkage!',
      'Sky Striker Mobilize - Engage!',
      'Sky Striker Mecha - Shark Cannon'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Use Engage to add Sky Striker Mecha - Widow Anchor.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ] },
          { settle: true }
        ]
      },
      { caption: 'Normal Summon Sky Striker Ace - Raye.', picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i } ] },
      {
        caption: 'Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Raye.',
        picks: [ { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i }, { cards: [ 'Sky Striker Ace - Raye' ] } ]
      },
      {
        caption: 'Activate Multirole for follow-up.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i }, { idle: true } ]
      },
      {
        caption: 'Set Sky Striker Mecha - Widow Anchor while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Sky Striker Ace - Shizuku' ],
      spells: [ 'Sky Striker Mecha Modules - Multirole', 'Sky Striker Mecha - Widow Anchor' ]
    },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-05-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Banish Multirole and use Super Poly on Shizuku',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous'
    ],
    oppHand: [
      'Sky Striker Ace - Raye',
      'Sky Striker Mecha Modules - Multirole',
      'Sky Striker Mobilize - Linkage!',
      'Sky Striker Mobilize - Engage!',
      'Sky Striker Mecha - Shark Cannon'
    ],
    steps: [
      {
        caption: 'Opponent: Use Engage to add Sky Striker Mecha - Widow Anchor.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i, opp: true },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Normal Summon Sky Striker Ace - Raye.',
        picks: [ { act: /^Normal Summon\s*·\s*Sky Striker Ace - Raye/i, opp: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Raye.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i, opp: true },
          { cards: [ 'Sky Striker Ace - Raye' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Activate Multirole for follow-up.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i, opp: true } ]
      },
      {
        caption: 'Opponent: Set Sky Striker Mecha - Widow Anchor while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Sky Striker Mecha Modules - Multirole with Cosmic Cyclone.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Cosmic Cyclone/ },
          { cards: [ 'Sky Striker Mecha Modules - Multirole' ], from: 8 },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ }, { yes: false } ]
      },
      {
        caption: 'Let their Set Sky Striker Mecha - Widow Anchor resolve on original Albaz.',
        picks: [
          { act: /^(?:Activate|Chain) · Sky Striker Mecha - Widow Anchor/, opp: true },
          { cards: [ 'Fallen of Albaz' ], from: 4, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Super Poly to make Mirrorjade the Iceblade Dragon.',
        picks: [
          { act: /^(?:Activate|Chain) · Super Polymerization/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Fallen of Albaz', 'Sky Striker Ace - Shizuku' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-sky-t1-06',
    deck: 'sky',
    first: true,
    opponent: 'branded',
    title: 'Area Zero and Multirole build Zero without a Normal Summon',
    hand: [
      'Sky Striker Mecha Modules - Multirole',
      'Sky Striker Airspace - Area Zero',
      'Sky Striker Mobilize - Engage!',
      'Forbidden Droplet',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Activate Multirole before exposing an engine card.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i }, { idle: true } ]
      },
      {
        caption: 'Activate Area Zero in the Field Zone.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Airspace - Area Zero/i }, { idle: true } ]
      },
      {
        caption: 'Use Multirole to send Area Zero to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i },
          { cards: [ 'Sky Striker Airspace - Area Zero' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Use Area Zero to Special Summon Raye.',
        picks: [ { act: /Sky Striker Airspace - Area Zero/i }, { cards: [ 'Sky Striker Ace - Raye' ] }, { idle: true } ]
      },
      {
        caption: 'Link Summon Sky Striker Ace - Kagari with Sky Striker Ace - Raye.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Kagari/i },
          { cards: [ 'Sky Striker Ace - Raye' ] },
          { yes: false }
        ]
      },
      {
        caption: 'Use Engage to add Sky Striker Ace - Roze.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i }, { cards: [ 'Sky Striker Ace - Roze' ] }, { settle: true } ]
      },
      {
        caption: 'Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Kagari.',
        picks: [ { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i }, { cards: [ 'Sky Striker Ace - Kagari' ] } ]
      },
      { caption: 'Use Roze to put your second Ace on field.', picks: [ { act: /Sky Striker Ace - Roze/i }, { settle: true } ] },
      {
        caption: 'Link Summon Sky Striker Ace = Zero with Sky Striker Ace - Shizuku and Sky Striker Ace - Roze.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace = Zero/i },
          { cards: [ 'Sky Striker Ace - Shizuku', 'Sky Striker Ace - Roze' ] }
        ]
      },
      {
        caption: 'Use Zero to get a Widow Anchor from your Deck.',
        picks: [ { act: /Sky Striker Ace = Zero/i }, { cards: [ 'Sky Striker Mecha - Widow Anchor' ], from: 1 }, { idle: true } ]
      },
      {
        caption: 'Set Sky Striker Mecha - Widow Anchor while your Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Sky Striker Ace = Zero' ], spells: [ 'Sky Striker Mecha Modules - Multirole', 'Sky Striker Mecha - Widow Anchor' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-sky-t1-06-break',
    deck: 'branded',
    first: false,
    opponent: 'sky',
    title: 'Banish Anchor then use Zero as material',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion'
    ],
    oppHand: [
      'Sky Striker Mecha Modules - Multirole',
      'Sky Striker Airspace - Area Zero',
      'Sky Striker Mobilize - Engage!',
      'Forbidden Droplet',
      'Ash Blossom & Joyous Spring'
    ],
    steps: [
      {
        caption: 'Opponent: Activate Multirole before exposing an engine card.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i, opp: true } ]
      },
      {
        caption: 'Opponent: Activate Area Zero in the Field Zone.',
        picks: [ { act: /^Activate\s*·\s*Sky Striker Airspace - Area Zero/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use Multirole to send Area Zero to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mecha Modules - Multirole/i, opp: true },
          { cards: [ 'Sky Striker Airspace - Area Zero' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Use Area Zero to Special Summon Raye.',
        picks: [ { act: /Sky Striker Airspace - Area Zero/i, opp: true }, { cards: [ 'Sky Striker Ace - Raye' ], opp: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace - Kagari with Sky Striker Ace - Raye.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Kagari/i, opp: true },
          { cards: [ 'Sky Striker Ace - Raye' ], opp: true },
          { yes: false, opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Engage to add Sky Striker Ace - Roze.',
        picks: [
          { act: /^Activate\s*·\s*Sky Striker Mobilize - Engage!/i, opp: true },
          { cards: [ 'Sky Striker Ace - Roze' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace - Shizuku with Sky Striker Ace - Kagari.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace - Shizuku/i, opp: true },
          { cards: [ 'Sky Striker Ace - Kagari' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Roze to put their second Ace on field.',
        picks: [ { act: /Sky Striker Ace - Roze/i, opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Link Summon Sky Striker Ace = Zero with Sky Striker Ace - Shizuku and Sky Striker Ace - Roze.',
        picks: [
          { act: /^(?:Link Summon|Special Summon)\s*·\s*Sky Striker Ace = Zero/i, opp: true },
          { cards: [ 'Sky Striker Ace - Shizuku', 'Sky Striker Ace - Roze' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Zero to get a Widow Anchor from their Deck.',
        picks: [ { act: /Sky Striker Ace = Zero/i, opp: true }, { cards: [ 'Sky Striker Mecha - Widow Anchor' ], from: 1, opp: true } ]
      },
      {
        caption: 'Opponent: Set Sky Striker Mecha - Widow Anchor while their Main Monster Zones are free.',
        picks: [ { act: /^Set\s*·\s*Sky Striker Mecha - Widow Anchor/i, opp: true } ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Sky Striker Mecha - Widow Anchor with Cosmic Cyclone.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Cosmic Cyclone/ },
          { cards: [ 'Sky Striker Mecha - Widow Anchor' ], from: 8 },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Sky Striker Ace = Zero.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Sky Striker Ace = Zero' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Sky Striker Mecha Modules - Multirole' ] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-luna-t1-01',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Gold Leo makes Liger with Perfume and Wolf',
    hand: [ 'Lunalight Gold Leo', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade', 'Foolish Burial Goods' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i } ] },
      {
        caption: 'Use Gold Leo to add and discard Silver Hound on resolution.',
        picks: [ { act: /Lunalight Gold Leo/i }, { cards: [ 'Lunalight Silver Hound' ] }, { cards: [ 'Lunalight Silver Hound' ] } ]
      },
      {
        caption: "Save Gold Leo's recovery and use Silver Hound to summon Kaleido Chick.",
        picks: [ { act: /Lunalight Silver Hound/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { settle: true } ]
      },
      {
        caption: 'Send Black Sheep as the cost of Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Black Sheep' ] } ]
      },
      { caption: "Recover Black Sheep with Gold Leo's second effect.", picks: [ { act: /Lunalight Gold Leo/i } ] },
      {
        caption: 'Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i },
          { act: /(?:add|search).+Polymerization/i },
          { cards: [ 'Polymerization' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Fuse Gold Leo and Kaleido Chick into Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i },
          { cards: [ 'Lunalight Perfume Dancer' ] },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ] }
        ]
      },
      {
        caption: 'Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i }, { cards: [ 'Polymerization' ] } ]
      },
      {
        caption: 'Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i }, { cards: [ 'Luna Light Perfume' ] }, { settle: true } ]
      },
      {
        caption: 'Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Luna Light Perfume/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { settle: true } ]
      },
      {
        caption: 'Use the revived Chick to send the real Leo Dancer to the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Leo Dancer' ] }, { settle: true } ]
      },
      {
        caption: "Use Perfume's GY effect and discard the reused Polymerization to find Wolf.",
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i },
          { cards: [ 'Polymerization' ] },
          { cards: [ 'Lunalight Wolf' ] },
          { settle: true }
        ]
      },
      { caption: 'Place Wolf in the Pendulum Zone.', picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Wolf/i } ] },
      {
        caption: 'Banish Leo Dancer and three more Lunalights with Wolf to make Liger.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Wolf/i },
          { cards: [ 'Lunalight Liger Dancer' ] },
          { cards: [ 'Lunalight Leo Dancer', 'Lunalight Gold Leo', 'Lunalight Black Sheep', 'Lunalight Silver Hound' ] },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Lunalight Liger Dancer', 'Lunalight Perfume Dancer', 'Lunalight Kaleido Chick' ], spells: [ 'Lunalight Wolf' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-01-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Limit the support and keep a Normal Summoned foothold',
    hand: [
      'Cosmic Cyclone',
      'Aluber the Jester of Despia',
      'Branded Fusion',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Fallen of Albaz'
    ],
    oppHand: [ 'Lunalight Gold Leo', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade', 'Foolish Burial Goods' ],
    steps: [
      { caption: 'Opponent: Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i, opp: true } ] },
      {
        caption: 'Opponent: Use Gold Leo to add and discard Silver Hound on resolution.',
        picks: [
          { act: /Lunalight Gold Leo/i, opp: true },
          { cards: [ 'Lunalight Silver Hound' ], opp: true },
          { cards: [ 'Lunalight Silver Hound' ], opp: true }
        ]
      },
      {
        caption: "Opponent: Save Gold Leo's recovery and use Silver Hound to summon Kaleido Chick.",
        picks: [ { act: /Lunalight Silver Hound/i, opp: true }, { cards: [ 'Lunalight Kaleido Chick' ], opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Send Black Sheep as the cost of Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Lunalight Black Sheep' ], opp: true } ]
      },
      { caption: "Opponent: Recover Black Sheep with Gold Leo's second effect.", picks: [ { act: /Lunalight Gold Leo/i, opp: true } ] },
      {
        caption: 'Opponent: Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i, opp: true },
          { act: /(?:add|search).+Polymerization/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Fuse Gold Leo and Kaleido Chick into Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i, opp: true },
          { cards: [ 'Lunalight Perfume Dancer' ], opp: true },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Polymerization' ], opp: true } ]
      },
      {
        caption: 'Opponent: Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i, opp: true }, { cards: [ 'Luna Light Perfume' ], opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i, opp: true },
          { cards: [ 'Lunalight Kaleido Chick' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Use the revived Chick to send the real Leo Dancer to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true },
          { cards: [ 'Lunalight Leo Dancer' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: "Opponent: Use Perfume's GY effect and discard the reused Polymerization to find Wolf.",
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { cards: [ 'Lunalight Wolf' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Place Wolf in the Pendulum Zone.',
        picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Wolf/i, opp: true } ]
      },
      {
        caption: 'Opponent: Banish Leo Dancer and three more Lunalights with Wolf to make Liger.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Wolf/i, opp: true },
          { cards: [ 'Lunalight Liger Dancer' ], opp: true },
          { cards: [ 'Lunalight Leo Dancer', 'Lunalight Gold Leo', 'Lunalight Black Sheep', 'Lunalight Silver Hound' ], opp: true },
          { settle: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Lunalight Wolf with Cosmic Cyclone.',
        picks: [ { idle: true }, { act: /^(?:Activate|Chain) · Cosmic Cyclone/ }, { cards: [ 'Lunalight Wolf' ], from: 8 }, { settle: true } ]
      },
      {
        caption: 'Normal Summon Aluber the Jester of Despia.',
        picks: [ { act: /^Normal Summon · Aluber the Jester of Despia/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Use Aluber to add Branded Opening for a later turn.',
        picks: [ { act: /^(?:Activate|Chain) · Aluber the Jester of Despia/ }, { cards: [ 'Branded Opening' ], from: 1 } ]
      },
      {
        caption: 'Set The Fallen & The Virtuous for the opponent’s turn.',
        picks: [ { act: /^Set · The Fallen & The Virtuous/ }, { act: /^Your Spell \/ Trap zone 4$/ }, { idle: true } ]
      }
    ],
    expect: { monsters: [ 'Aluber the Jester of Despia' ], spells: [ 'The Fallen & The Virtuous' ] },
    oppExpect: { monsters: [ 'Lunalight Liger Dancer', 'Lunalight Perfume Dancer', 'Lunalight Kaleido Chick' ], spells: [] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-luna-t1-02',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Chick and Tiger make Tiger King with Tenki',
    hand: [ 'Lunalight Kaleido Chick', 'Lunalight Tiger', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Kaleido Chick.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Kaleido Chick/i } ] },
      {
        caption: 'Use Kaleido Chick to send Gold Leo to the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Gold Leo' ] }, { settle: true } ]
      },
      {
        caption: 'Place Lunalight Tiger in the Pendulum Zone.',
        picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Tiger/i } ]
      },
      {
        caption: 'Use the Scale to revive Gold Leo as material and skip its negated trigger.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Tiger/i }, { cards: [ 'Lunalight Gold Leo' ] }, { yes: false }, { settle: true } ]
      },
      {
        caption: 'Overlay both Level 4 Beast-Warriors into Tiger King.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Brotherhood of the Fire Fist - Tiger King/i },
          { cards: [ 'Lunalight Kaleido Chick', 'Lunalight Gold Leo' ] }
        ]
      },
      {
        caption: 'Tiger King Sets Tenki straight from the Deck.',
        picks: [ { act: /Brotherhood of the Fire Fist - Tiger King/i }, { cards: [ 'Fire Formation - Tenki' ] }, { settle: true } ]
      },
      {
        caption: 'Activate the Set Tenki and pick up Emerald Bird.',
        picks: [ { act: /^Activate\s*·\s*Fire Formation - Tenki/i }, { yes: true }, { cards: [ 'Lunalight Emerald Bird' ] }, { settle: true } ]
      }
    ],
    expect: { monsters: [ 'Brotherhood of the Fire Fist - Tiger King' ], spells: [ 'Lunalight Tiger', 'Fire Formation - Tenki' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-02-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Take Tiger King as the Xyz material and cut Tiger',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion'
    ],
    oppHand: [ 'Lunalight Kaleido Chick', 'Lunalight Tiger', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade' ],
    steps: [
      {
        caption: 'Opponent: Normal Summon Kaleido Chick.',
        picks: [ { act: /^Normal Summon\s*·\s*Lunalight Kaleido Chick/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use Kaleido Chick to send Gold Leo to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Place Lunalight Tiger in the Pendulum Zone.',
        picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Tiger/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use the Scale to revive Gold Leo as material and skip its negated trigger.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Tiger/i, opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true },
          { yes: false, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Overlay both Level 4 Beast-Warriors into Tiger King.',
        picks: [
          { act: /^(?:Special Summon|Xyz Summon|Link Summon)\s*·\s*Brotherhood of the Fire Fist - Tiger King/i, opp: true },
          { cards: [ 'Lunalight Kaleido Chick', 'Lunalight Gold Leo' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Tiger King Sets Tenki straight from the Deck.',
        picks: [
          { act: /Brotherhood of the Fire Fist - Tiger King/i, opp: true },
          { cards: [ 'Fire Formation - Tenki' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Activate the Set Tenki and pick up Emerald Bird.',
        picks: [
          { act: /^Activate\s*·\s*Fire Formation - Tenki/i, opp: true },
          { yes: true, opp: true },
          { cards: [ 'Lunalight Emerald Bird' ], opp: true },
          { settle: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Banish Lunalight Tiger with Cosmic Cyclone.',
        picks: [ { idle: true }, { act: /^(?:Activate|Chain) · Cosmic Cyclone/ }, { cards: [ 'Lunalight Tiger' ], from: 8 }, { settle: true } ]
      },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Brotherhood of the Fire Fist - Tiger King.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Brotherhood of the Fire Fist - Tiger King' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Fire Formation - Tenki' ] },
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-luna-t1-03',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Tenki produces Perfume and Chick with Wolf still held',
    hand: [
      'Fire Formation - Tenki',
      'Ash Blossom & Joyous Spring',
      'Infinite Impermanence',
      'Foolish Burial Goods',
      'Lunalight Serenade Dance'
    ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Activate Tenki to add Gold Leo before your Normal Summon.',
        picks: [ { act: /^Activate\s*·\s*Fire Formation - Tenki/i }, { yes: true }, { cards: [ 'Lunalight Gold Leo' ] }, { idle: true } ]
      },
      { caption: 'Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i } ] },
      {
        caption: 'Use Gold Leo to add and discard Silver Hound on resolution.',
        picks: [ { act: /Lunalight Gold Leo/i }, { cards: [ 'Lunalight Silver Hound' ] }, { cards: [ 'Lunalight Silver Hound' ] } ]
      },
      {
        caption: "Save Gold Leo's recovery and use Silver Hound to summon Kaleido Chick.",
        picks: [ { act: /Lunalight Silver Hound/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { settle: true } ]
      },
      {
        caption: 'Send Black Sheep as the cost of Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Black Sheep' ] } ]
      },
      { caption: "Recover Black Sheep with Gold Leo's second effect.", picks: [ { act: /Lunalight Gold Leo/i } ] },
      {
        caption: 'Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i },
          { act: /(?:add|search).+Polymerization/i },
          { cards: [ 'Polymerization' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Fuse Gold Leo and Kaleido Chick into Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i },
          { cards: [ 'Lunalight Perfume Dancer' ] },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ] }
        ]
      },
      {
        caption: 'Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i }, { cards: [ 'Polymerization' ] } ]
      },
      {
        caption: 'Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i }, { cards: [ 'Luna Light Perfume' ] }, { settle: true } ]
      },
      {
        caption: 'Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Luna Light Perfume/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { settle: true } ]
      },
      {
        caption: 'Use the revived Chick to send the real Leo Dancer to the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Leo Dancer' ] }, { settle: true } ]
      },
      {
        caption: "Use Perfume's GY effect and discard the reused Polymerization to find Wolf.",
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i },
          { cards: [ 'Polymerization' ] },
          { cards: [ 'Lunalight Wolf' ] },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Lunalight Perfume Dancer', 'Lunalight Kaleido Chick' ], spells: [ 'Fire Formation - Tenki' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-03-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Take Perfume as Fusion material and remove Chick',
    hand: [
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion',
      'Nadir Servant'
    ],
    oppHand: [
      'Fire Formation - Tenki',
      'Ash Blossom & Joyous Spring',
      'Infinite Impermanence',
      'Foolish Burial Goods',
      'Lunalight Serenade Dance'
    ],
    steps: [
      {
        caption: 'Opponent: Activate Tenki to add Gold Leo before their Normal Summon.',
        picks: [
          { act: /^Activate\s*·\s*Fire Formation - Tenki/i, opp: true },
          { yes: true, opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true }
        ]
      },
      { caption: 'Opponent: Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i, opp: true } ] },
      {
        caption: 'Opponent: Use Gold Leo to add and discard Silver Hound on resolution.',
        picks: [
          { act: /Lunalight Gold Leo/i, opp: true },
          { cards: [ 'Lunalight Silver Hound' ], opp: true },
          { cards: [ 'Lunalight Silver Hound' ], opp: true }
        ]
      },
      {
        caption: "Opponent: Save Gold Leo's recovery and use Silver Hound to summon Kaleido Chick.",
        picks: [ { act: /Lunalight Silver Hound/i, opp: true }, { cards: [ 'Lunalight Kaleido Chick' ], opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Send Black Sheep as the cost of Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Lunalight Black Sheep' ], opp: true } ]
      },
      { caption: "Opponent: Recover Black Sheep with Gold Leo's second effect.", picks: [ { act: /Lunalight Gold Leo/i, opp: true } ] },
      {
        caption: 'Opponent: Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i, opp: true },
          { act: /(?:add|search).+Polymerization/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Fuse Gold Leo and Kaleido Chick into Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i, opp: true },
          { cards: [ 'Lunalight Perfume Dancer' ], opp: true },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Polymerization' ], opp: true } ]
      },
      {
        caption: 'Opponent: Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i, opp: true }, { cards: [ 'Luna Light Perfume' ], opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i, opp: true },
          { cards: [ 'Lunalight Kaleido Chick' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Use the revived Chick to send the real Leo Dancer to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true },
          { cards: [ 'Lunalight Leo Dancer' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: "Opponent: Use Perfume's GY effect and discard the reused Polymerization to find Wolf.",
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { cards: [ 'Lunalight Wolf' ], opp: true },
          { settle: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Lunalight Perfume Dancer.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Lunalight Perfume Dancer' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Send Titaniklad and banish Lunalight Kaleido Chick with Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/ },
          { cards: [ 'Titaniklad the Ash Dragon' ], from: 64 },
          { cards: [ 'Lunalight Kaleido Chick' ], from: 4 },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Fire Formation - Tenki' ] }
  },
  {
    id: 'opp-luna-t1-04',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Masquerade leaves Liger beside Perfume Dancer',
    hand: [ 'Lunalight Masquerade', 'Lunalight Gold Leo', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Tiger' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Activate Lunalight Masquerade.', picks: [ { act: /^Activate\s*·\s*Lunalight Masquerade/i }, { idle: true } ] },
      {
        caption: 'Use Masquerade to send Silver Hound from Deck.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Masquerade/i }, { cards: [ 'Lunalight Silver Hound' ] } ]
      },
      {
        caption: 'Use Hound to summon Kaleido Chick from the Deck.',
        picks: [ { act: /Lunalight Silver Hound/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { idle: true } ]
      },
      {
        caption: 'Use Kaleido Chick to send Lunalight Leo Dancer.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Leo Dancer' ] }, { idle: true } ]
      },
      { caption: 'Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i } ] },
      {
        caption: 'Use Gold Leo to add and discard Lunalight Black Sheep.',
        picks: [ { act: /Lunalight Gold Leo/i }, { cards: [ 'Lunalight Black Sheep' ] }, { cards: [ 'Lunalight Black Sheep' ] } ]
      },
      { caption: 'Use Gold Leo to recover the Sheep you just discarded.', picks: [ { act: /Lunalight Gold Leo/i } ] },
      {
        caption: 'Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i },
          { act: /(?:add|search).+Polymerization/i },
          { cards: [ 'Polymerization' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Use Polymerization to Fusion Summon Lunalight Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i },
          { cards: [ 'Lunalight Perfume Dancer' ] },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ] }
        ]
      },
      {
        caption: 'Use Masquerade and Perfume Dancer on the same Chain.',
        picks: [
          { yes: false },
          { act: /Lunalight Masquerade/i },
          { act: /Lunalight Perfume Dancer/i },
          { cards: [ 'Luna Light Perfume' ] },
          { cards: [ 'Polymerization' ] },
          { yes: true },
          { cards: [ 'Luna Light Perfume' ] },
          { idle: true }
        ]
      },
      {
        caption: 'Use Polymerization to Fusion Summon Lunalight Liger Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i },
          { cards: [ 'Lunalight Liger Dancer' ] },
          { cards: [ 'Lunalight Leo Dancer', 'Lunalight Silver Hound', 'Lunalight Black Sheep', 'Lunalight Gold Leo' ] },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Lunalight Liger Dancer', 'Lunalight Perfume Dancer' ], spells: [ 'Lunalight Masquerade' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-04-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Take one support body before Liger’s sweep resolves',
    hand: [
      'Branded Fusion',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Fallen of Albaz',
      'Ash Blossom & Joyous Spring',
      'Nadir Servant'
    ],
    oppHand: [ 'Lunalight Masquerade', 'Lunalight Gold Leo', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Tiger' ],
    steps: [
      { caption: 'Opponent: Activate Lunalight Masquerade.', picks: [ { act: /^Activate\s*·\s*Lunalight Masquerade/i, opp: true } ] },
      {
        caption: 'Opponent: Use Masquerade to send Silver Hound from Deck.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Masquerade/i, opp: true }, { cards: [ 'Lunalight Silver Hound' ], opp: true } ]
      },
      {
        caption: 'Opponent: Use Hound to summon Kaleido Chick from the Deck.',
        picks: [ { act: /Lunalight Silver Hound/i, opp: true }, { cards: [ 'Lunalight Kaleido Chick' ], opp: true } ]
      },
      {
        caption: 'Opponent: Use Kaleido Chick to send Lunalight Leo Dancer.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Lunalight Leo Dancer' ], opp: true } ]
      },
      { caption: 'Opponent: Normal Summon Gold Leo.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Gold Leo/i, opp: true } ] },
      {
        caption: 'Opponent: Use Gold Leo to add and discard Lunalight Black Sheep.',
        picks: [
          { act: /Lunalight Gold Leo/i, opp: true },
          { cards: [ 'Lunalight Black Sheep' ], opp: true },
          { cards: [ 'Lunalight Black Sheep' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Gold Leo to recover the Sheep you just discarded.',
        picks: [ { act: /Lunalight Gold Leo/i, opp: true } ]
      },
      {
        caption: 'Opponent: Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i, opp: true },
          { act: /(?:add|search).+Polymerization/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Use Polymerization to Fusion Summon Lunalight Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i, opp: true },
          { cards: [ 'Lunalight Perfume Dancer' ], opp: true },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Masquerade and Perfume Dancer on the same Chain.',
        picks: [
          { yes: false, opp: true },
          { act: /Lunalight Masquerade/i, opp: true },
          { act: /Lunalight Perfume Dancer/i, opp: true },
          { cards: [ 'Luna Light Perfume' ], opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { yes: true, opp: true },
          { cards: [ 'Luna Light Perfume' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Polymerization to Fusion Summon Lunalight Liger Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i, opp: true },
          { cards: [ 'Lunalight Liger Dancer' ], opp: true },
          { cards: [ 'Lunalight Leo Dancer', 'Lunalight Silver Hound', 'Lunalight Black Sheep', 'Lunalight Gold Leo' ], opp: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Use Branded Fusion for Lubellion.',
        picks: [
          { act: /^(?:Activate|Chain) · Branded Fusion/ },
          { cards: [ 'Lubellion the Searing Dragon' ], from: 64 },
          { cards: [ 'Fallen of the White Dragon', 'Aluber the Jester of Despia' ], from: 1 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Defence$/i }
        ]
      },
      {
        caption: 'Discard Ogre and make Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Lubellion the Searing Dragon/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Lubellion the Searing Dragon', 'Fallen of the White Dragon' ] },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Opponent activates Liger’s sweep and sends Cat Dancer.',
        picks: [
          { act: /^(?:Activate|Chain) · Lunalight Liger Dancer/, opp: true },
          { cards: [ 'Lunalight Cat Dancer' ], from: 64, opp: true }
        ]
      },
      {
        caption: 'Send Titaniklad and banish Lunalight Perfume Dancer with Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/ },
          { cards: [ 'Titaniklad the Ash Dragon' ], from: 64 },
          { cards: [ 'Lunalight Perfume Dancer' ], from: 4 },
          { settle: true }
        ]
      },
      {
        caption: 'Set The Fallen & The Virtuous for the opponent’s turn.',
        picks: [ { act: /^Set · The Fallen & The Virtuous/ }, { act: /^Your Spell \/ Trap zone 4$/ }, { idle: true } ]
      }
    ],
    expect: { monsters: [], spells: [ 'The Fallen & The Virtuous' ] },
    oppExpect: { monsters: [ 'Lunalight Liger Dancer' ], spells: [ 'Lunalight Masquerade' ] }
  },
  {
    id: 'opp-luna-t1-05',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Burial Goods develops two monsters without spending the Normal Summon',
    hand: [ 'Foolish Burial Goods', 'Lunalight Black Sheep', 'Lunalight Silver Hound', 'Infinite Impermanence', 'Lunalight Tiger' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      {
        caption: 'Use Foolish Burial Goods to put Serenade Dance in the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Foolish Burial Goods/i }, { cards: [ 'Lunalight Serenade Dance' ] }, { idle: true } ]
      },
      {
        caption: 'Banish Serenade Dance and send the held Hound to summon Gold Leo.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Serenade Dance/i },
          { cards: [ 'Lunalight Silver Hound' ] },
          { cards: [ 'Lunalight Gold Leo' ] }
        ]
      },
      {
        caption: 'Use Hound to summon Kaleido Chick from the Deck.',
        picks: [ { act: /Lunalight Silver Hound/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { idle: true } ]
      },
      {
        caption: 'Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i },
          { act: /(?:add|search).+Polymerization/i },
          { cards: [ 'Polymerization' ] },
          { yes: false },
          { idle: true }
        ]
      },
      {
        caption: 'Use Polymerization to Fusion Summon Lunalight Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i },
          { cards: [ 'Lunalight Perfume Dancer' ] },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ] }
        ]
      },
      {
        caption: 'Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i }, { cards: [ 'Polymerization' ] } ]
      },
      {
        caption: 'Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i }, { cards: [ 'Luna Light Perfume' ] }, { settle: true } ]
      },
      {
        caption: 'Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [ { act: /^Activate\s*·\s*Luna Light Perfume/i }, { cards: [ 'Lunalight Kaleido Chick' ] }, { settle: true } ]
      }
    ],
    expect: { monsters: [ 'Lunalight Perfume Dancer', 'Lunalight Kaleido Chick' ], spells: [] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-05-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Fuse using Perfume, then banish Kaleido Chick',
    hand: [
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion',
      'Nadir Servant'
    ],
    oppHand: [ 'Foolish Burial Goods', 'Lunalight Black Sheep', 'Lunalight Silver Hound', 'Infinite Impermanence', 'Lunalight Tiger' ],
    steps: [
      {
        caption: 'Opponent: Use Foolish Burial Goods to put Serenade Dance in the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Foolish Burial Goods/i, opp: true }, { cards: [ 'Lunalight Serenade Dance' ], opp: true } ]
      },
      {
        caption: 'Opponent: Banish Serenade Dance and send the held Hound to summon Gold Leo.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Serenade Dance/i, opp: true },
          { cards: [ 'Lunalight Silver Hound' ], opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Hound to summon Kaleido Chick from the Deck.',
        picks: [ { act: /Lunalight Silver Hound/i, opp: true }, { cards: [ 'Lunalight Kaleido Chick' ], opp: true } ]
      },
      {
        caption: 'Opponent: Discard Black Sheep to find Polymerization.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Black Sheep/i, opp: true },
          { act: /(?:add|search).+Polymerization/i, opp: true },
          { cards: [ 'Polymerization' ], opp: true },
          { yes: false, opp: true }
        ]
      },
      {
        caption: 'Opponent: Use Polymerization to Fusion Summon Lunalight Perfume Dancer.',
        picks: [
          { act: /^Activate\s*·\s*Polymerization/i, opp: true },
          { cards: [ 'Lunalight Perfume Dancer' ], opp: true },
          { cards: [ 'Lunalight Gold Leo', 'Lunalight Kaleido Chick' ], opp: true }
        ]
      },
      {
        caption: 'Opponent: Chain Kaleido Chick to recover Polymerization.',
        picks: [ { act: /Lunalight Kaleido Chick/i, opp: true }, { cards: [ 'Polymerization' ], opp: true } ]
      },
      {
        caption: 'Opponent: Chain Perfume Dancer to find Luna Light Perfume.',
        picks: [ { act: /Lunalight Perfume Dancer/i, opp: true }, { cards: [ 'Luna Light Perfume' ], opp: true }, { settle: true } ]
      },
      {
        caption: 'Opponent: Use Luna Light Perfume to revive Kaleido Chick.',
        picks: [
          { act: /^Activate\s*·\s*Luna Light Perfume/i, opp: true },
          { cards: [ 'Lunalight Kaleido Chick' ], opp: true },
          { settle: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Lunalight Perfume Dancer.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Lunalight Perfume Dancer' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      },
      {
        caption: 'Send Titaniklad and banish Lunalight Kaleido Chick with Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/ },
          { cards: [ 'Titaniklad the Ash Dragon' ], from: 64 },
          { cards: [ 'Lunalight Kaleido Chick' ], from: 4 },
          { settle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [] }
  },
  {
    id: 'opp-luna-t1-06',
    deck: 'luna',
    first: true,
    opponent: 'branded',
    title: 'Tiger and Chick make Defense Position Bagooska',
    hand: [ 'Lunalight Kaleido Chick', 'Lunalight Tiger', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade' ],
    oppHand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
    steps: [
      { caption: 'Normal Summon Kaleido Chick.', picks: [ { act: /^Normal Summon\s*·\s*Lunalight Kaleido Chick/i } ] },
      {
        caption: 'Use Kaleido Chick to send Gold Leo to the Graveyard.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i }, { cards: [ 'Lunalight Gold Leo' ] }, { settle: true } ]
      },
      {
        caption: 'Place Lunalight Tiger in the Pendulum Zone.',
        picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Tiger/i } ]
      },
      {
        caption: 'Use the Scale to revive Gold Leo as material and skip its negated trigger.',
        picks: [ { act: /^Activate\s*·\s*Lunalight Tiger/i }, { cards: [ 'Lunalight Gold Leo' ] }, { yes: false }, { settle: true } ]
      },
      {
        caption: 'Overlay both Level 4s for Defense Position Bagooska.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Number 41: Bagooska the Terribly Tired Tapir/ },
          { cards: [ 'Lunalight Kaleido Chick', 'Lunalight Gold Leo' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Defence$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Number 41: Bagooska the Terribly Tired Tapir' ], spells: [ 'Lunalight Tiger' ] },
    oppExpect: {
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Fallen of Albaz', 'The Fallen & The Virtuous' ],
      monsters: [],
      spells: []
    }
  },
  {
    id: 'opp-luna-t1-06-break',
    deck: 'branded',
    first: false,
    opponent: 'luna',
    title: 'Disable Bagooska before you activate an on-field starter',
    hand: [
      'Infinite Impermanence',
      'Fallen of Albaz',
      'Ghost Ogre & Snow Rabbit',
      'The Fallen & The Virtuous',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion'
    ],
    oppHand: [ 'Lunalight Kaleido Chick', 'Lunalight Tiger', 'Ash Blossom & Joyous Spring', 'Infinite Impermanence', 'Lunalight Masquerade' ],
    steps: [
      {
        caption: 'Opponent: Normal Summon Kaleido Chick.',
        picks: [ { act: /^Normal Summon\s*·\s*Lunalight Kaleido Chick/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use Kaleido Chick to send Gold Leo to the Graveyard.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Kaleido Chick/i, opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Place Lunalight Tiger in the Pendulum Zone.',
        picks: [ { act: /^(?:Activate|Place|Set).*(?:Pendulum.*)?Lunalight Tiger/i, opp: true } ]
      },
      {
        caption: 'Opponent: Use the Scale to revive Gold Leo as material and skip its negated trigger.',
        picks: [
          { act: /^Activate\s*·\s*Lunalight Tiger/i, opp: true },
          { cards: [ 'Lunalight Gold Leo' ], opp: true },
          { yes: false, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Opponent: Overlay both Level 4s for Defense Position Bagooska.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Number 41: Bagooska the Terribly Tired Tapir/, opp: true },
          { cards: [ 'Lunalight Kaleido Chick', 'Lunalight Gold Leo' ], from: 4, opp: true },
          { act: /^Your Monster zone 3$/, opp: true },
          { act: /^Face-up Defence$/i, opp: true }
        ]
      },
      { caption: 'Opponent ends their turn. Draw your sixth card.', picks: [ { act: /^End turn/, opp: true } ] },
      {
        caption: 'Use Imperm from hand on Number 41: Bagooska the Terribly Tired Tapir.',
        picks: [
          { idle: true },
          { act: /^(?:Activate|Chain) · Infinite Impermanence/ },
          { cards: [ 'Number 41: Bagooska the Terribly Tired Tapir' ], from: 4 },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon Fallen of Albaz.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/ } ]
      },
      {
        caption: 'Discard Ghost Ogre & Snow Rabbit and use original Albaz with Number 41: Bagooska the Terribly Tired Tapir.',
        picks: [
          { act: /^(?:Activate|Chain) · Fallen of Albaz/ },
          { cards: [ 'Ghost Ogre & Snow Rabbit' ], from: 2 },
          { cards: [ 'Mirrorjade the Iceblade Dragon' ], from: 64 },
          { cards: [ 'Number 41: Bagooska the Terribly Tired Tapir' ], from: 4 },
          { act: /^Your Monster zone 3$/ },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: { monsters: [ 'Mirrorjade the Iceblade Dragon' ], spells: [] },
    oppExpect: { monsters: [], spells: [ 'Lunalight Tiger' ] },
    side: { in: [ 'Infinite Impermanence' ], out: [ 'Mulcharmy Fuwalos' ] }
  },
  {
    id: 'opp-hero-t1-01',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Dark Law shuts off the Graveyard',
    hand: [ 'A Hero Lives', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet', 'Favorite Contact' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Pay half your LP to bring Shadow Mist out from the Deck.',
        picks: [
          { act: /^Activate · A Hero Lives/ },
          { from: 1, cards: [ 'Elemental HERO Shadow Mist' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Shadow Mist finds Mask Change on its own summon effect.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Elemental HERO Shadow Mist/ }, { from: 1, cards: [ 'Mask Change' ] }, { settle: true } ]
      },
      {
        caption: 'Use Mask Change on Shadow Mist and summon Dark Law.',
        picks: [
          { act: /^Activate · Mask Change/ },
          { from: 4, cards: [ 'Elemental HERO Shadow Mist' ] },
          { from: 64, cards: [ 'Masked HERO Dark Law' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Masked HERO Dark Law' ],
      spells: [],
      hand: [ 'Forbidden Droplet', 'Mulcharmy Fuwalos', 'Favorite Contact', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'A Hero Lives', 'Elemental HERO Shadow Mist', 'Mask Change' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-01-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Use Dark Law as Fusion Material before relying on the Graveyard',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'A Hero Lives', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet', 'Favorite Contact' ],
    steps: [
      {
        caption: 'Pay half your LP to bring Shadow Mist out from the Deck.',
        picks: [
          { act: /^Activate · A Hero Lives/, opp: true },
          { from: 1, cards: [ 'Elemental HERO Shadow Mist' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Shadow Mist finds Mask Change on its own summon effect.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Elemental HERO Shadow Mist/, opp: true },
          { from: 1, cards: [ 'Mask Change' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Mask Change on Shadow Mist and summon Dark Law.',
        picks: [
          { act: /^Activate · Mask Change/, opp: true },
          { from: 4, cards: [ 'Elemental HERO Shadow Mist' ], opp: true },
          { from: 64, cards: [ 'Masked HERO Dark Law' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Normal Summon the original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/i }, { yes: false } ]
      },
      {
        caption: 'Fuse Dark Law and Albaz into Shining Flare Wingman with Super Polymerization.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Favorite HERO Shining Flare Wingman' ] },
          { from: 4, cards: [ 'Masked HERO Dark Law', 'Fallen of Albaz' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Favorite HERO Shining Flare Wingman' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Fallen of Albaz', 'Super Polymerization' ],
      banished: [ 'Ghost Ogre & Snow Rabbit' ]
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Forbidden Droplet', 'Mulcharmy Fuwalos', 'Favorite Contact', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'A Hero Lives', 'Elemental HERO Shadow Mist', 'Mask Change', 'Masked HERO Dark Law' ],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-02',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Fusion Destiny makes Phoenix Enforcer',
    hand: [ 'Fusion Destiny', 'Vision HERO Faris', 'Elemental HERO Neos', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/ },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ] },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ],
      spells: [],
      hand: [ 'Vision HERO Faris', 'Elemental HERO Neos', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos' ],
      grave: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier', 'Fusion Destiny' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-02-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Fuse Phoenix Enforcer away without destroying it',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Fusion Destiny', 'Vision HERO Faris', 'Elemental HERO Neos', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos' ],
    steps: [
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/, opp: true },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ], opp: true },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Normal Summon the original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/i }, { yes: false } ]
      },
      {
        caption: 'Use Super Polymerization with Albaz and Phoenix Enforcer to make Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Fallen of Albaz', 'Destiny HERO - Destroyer Phoenix Enforcer' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Vision HERO Faris', 'Elemental HERO Neos', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos' ],
      grave: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier', 'Fusion Destiny', 'Destiny HERO - Destroyer Phoenix Enforcer' ],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-03',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Faris puts Increase in the back row',
    hand: [ 'Vision HERO Faris', 'Destiny HERO - Malicious', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Discard Malicious to Special Summon Faris from hand.',
        picks: [
          { act: /^Activate · Vision HERO Faris/ },
          { from: 2, cards: [ 'Destiny HERO - Malicious' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Faris puts Increase in the Spell & Trap Zone.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Vision HERO Faris/ }, { from: 1, cards: [ 'Vision HERO Increase' ] }, { settle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Vision HERO Faris' ],
      spells: [ 'Vision HERO Increase' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
      grave: [ 'Destiny HERO - Malicious' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-03-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Destroy the face-up Increase before spending Branded Fusion',
    hand: [
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Ash Blossom & Joyous Spring',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Vision HERO Faris', 'Destiny HERO - Malicious', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
    steps: [
      {
        caption: 'Discard Malicious to Special Summon Faris from hand.',
        picks: [
          { act: /^Activate · Vision HERO Faris/, opp: true },
          { from: 2, cards: [ 'Destiny HERO - Malicious' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Faris puts Increase in the Spell & Trap Zone.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Vision HERO Faris/, opp: true },
          { from: 1, cards: [ 'Vision HERO Increase' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Send Titaniklad with The Fallen & The Virtuous to destroy Increase in the back row.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 8, cards: [ 'Vision HERO Increase' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Branded Fusion uses White Dragon and Mercourier to make Lubellion.',
        picks: [
          { act: /^Activate · Branded Fusion/ },
          { from: 64, cards: [ 'Lubellion the Searing Dragon' ] },
          { from: 1, cards: [ 'Fallen of the White Dragon', 'Tri-Brigade Mercourier' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Discard Branded in White and recycle the two materials for Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Lubellion the Searing Dragon/ },
          { from: 2, cards: [ 'Branded in White' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { cards: [ 'Fallen of the White Dragon', 'Lubellion the Searing Dragon' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Ghost Ogre & Snow Rabbit', 'Ash Blossom & Joyous Spring', 'Aluber the Jester of Despia' ],
      grave: [ 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous', 'Tri-Brigade Mercourier', 'Branded Fusion', 'Branded in White' ],
      banished: []
    },
    oppExpect: {
      monsters: [ 'Vision HERO Faris' ],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
      grave: [ 'Destiny HERO - Malicious', 'Vision HERO Increase' ],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-04',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Dark Law and Phoenix Enforcer share the field',
    hand: [ 'A Hero Lives', 'Fusion Destiny', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Pay half your LP to bring Shadow Mist out from the Deck.',
        picks: [
          { act: /^Activate · A Hero Lives/ },
          { from: 1, cards: [ 'Elemental HERO Shadow Mist' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Shadow Mist finds Mask Change on its own summon effect.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Elemental HERO Shadow Mist/ }, { from: 1, cards: [ 'Mask Change' ] }, { settle: true } ]
      },
      {
        caption: 'Use Mask Change on Shadow Mist and summon Dark Law.',
        picks: [
          { act: /^Activate · Mask Change/ },
          { from: 4, cards: [ 'Elemental HERO Shadow Mist' ] },
          { from: 64, cards: [ 'Masked HERO Dark Law' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/ },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ] },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ] },
          { act: /^Your Monster zone 4$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Masked HERO Dark Law', 'Destiny HERO - Destroyer Phoenix Enforcer' ],
      spells: [],
      hand: [ 'Mulcharmy Fuwalos', 'Ash Blossom & Joyous Spring', 'Forbidden Droplet' ],
      grave: [
        'A Hero Lives',
        'Elemental HERO Shadow Mist',
        'Mask Change',
        'Destiny HERO - Denier',
        'Destiny HERO - Malicious',
        'Fusion Destiny'
      ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-04-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Use both opposing Fusions for Shining Flare Wingman',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'A Hero Lives', 'Fusion Destiny', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Forbidden Droplet' ],
    steps: [
      {
        caption: 'Pay half your LP to bring Shadow Mist out from the Deck.',
        picks: [
          { act: /^Activate · A Hero Lives/, opp: true },
          { from: 1, cards: [ 'Elemental HERO Shadow Mist' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Shadow Mist finds Mask Change on its own summon effect.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Elemental HERO Shadow Mist/, opp: true },
          { from: 1, cards: [ 'Mask Change' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Mask Change on Shadow Mist and summon Dark Law.',
        picks: [
          { act: /^Activate · Mask Change/, opp: true },
          { from: 4, cards: [ 'Elemental HERO Shadow Mist' ], opp: true },
          { from: 64, cards: [ 'Masked HERO Dark Law' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/, opp: true },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ], opp: true },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ], opp: true },
          { act: /^Your Monster zone 4$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Super Polymerization uses Dark Law and Phoenix Enforcer together, before either can respond.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Favorite HERO Shining Flare Wingman' ] },
          { from: 4, cards: [ 'Masked HERO Dark Law', 'Destiny HERO - Destroyer Phoenix Enforcer' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Favorite HERO Shining Flare Wingman' ],
      spells: [],
      hand: [ 'Fallen of Albaz', 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Super Polymerization' ],
      banished: [ 'Ghost Ogre & Snow Rabbit' ]
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Mulcharmy Fuwalos', 'Ash Blossom & Joyous Spring', 'Forbidden Droplet' ],
      grave: [
        'A Hero Lives',
        'Elemental HERO Shadow Mist',
        'Mask Change',
        'Destiny HERO - Denier',
        'Destiny HERO - Malicious',
        'Fusion Destiny',
        'Masked HERO Dark Law',
        'Destiny HERO - Destroyer Phoenix Enforcer'
      ],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-05',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Phoenix Enforcer beside a Set Favorite Contact',
    hand: [ 'Fusion Destiny', 'Favorite Contact', 'Elemental HERO Neos', 'Elemental HERO Shadow Mist', 'Ash Blossom & Joyous Spring' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/ },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ] },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Set Favorite Contact in the back row.',
        picks: [ { act: /^Set · Favorite Contact/ }, { act: /^Your Spell \/ Trap zone 2$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ],
      spells: [ 'Favorite Contact' ],
      hand: [ 'Elemental HERO Neos', 'Elemental HERO Shadow Mist', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier', 'Fusion Destiny' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-05-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Draw out Favorite Contact and fuse both HERO bosses',
    hand: [
      'Aluber the Jester of Despia',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded in White',
      'Ash Blossom & Joyous Spring',
      'Branded Fusion'
    ],
    oppHand: [ 'Fusion Destiny', 'Favorite Contact', 'Elemental HERO Neos', 'Elemental HERO Shadow Mist', 'Ash Blossom & Joyous Spring' ],
    steps: [
      {
        caption: 'Use Fusion Destiny with Malicious and Denier to make Phoenix Enforcer.',
        picks: [
          { act: /^Activate · Fusion Destiny/, opp: true },
          { from: 64, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer' ], opp: true },
          { from: 1, cards: [ 'Destiny HERO - Malicious', 'Destiny HERO - Denier' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Favorite Contact in the back row.',
        picks: [ { act: /^Set · Favorite Contact/, opp: true }, { act: /^Your Spell \/ Trap zone 2$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Normal Summon Aluber and use its search. They reveal Favorite Contact and make Sunrise.',
        picks: [
          { act: /^Normal Summon · Aluber the Jester of Despia/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Aluber the Jester of Despia/ },
          { act: /^Chain · Favorite Contact/, opp: true },
          { from: 64, cards: [ 'Elemental HERO Sunrise' ], opp: true },
          { from: 2, cards: [ 'Elemental HERO Neos', 'Elemental HERO Shadow Mist' ], opp: true },
          { act: /^Your Monster zone 4$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { from: 1, cards: [ 'Branded Opening' ] }
        ]
      },
      {
        caption: 'Fuse Sunrise and Phoenix Enforcer with Super Polymerization.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Favorite HERO Shining Flare Wingman' ] },
          { from: 4, cards: [ 'Destiny HERO - Destroyer Phoenix Enforcer', 'Elemental HERO Sunrise' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Aluber the Jester of Despia', 'Favorite HERO Shining Flare Wingman' ],
      spells: [],
      hand: [ 'Branded Opening', 'Ash Blossom & Joyous Spring', 'Branded in White', 'Branded Fusion' ],
      grave: [ 'Ghost Ogre & Snow Rabbit', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [
        'Destiny HERO - Malicious',
        'Destiny HERO - Denier',
        'Fusion Destiny',
        'Favorite Contact',
        'Destiny HERO - Destroyer Phoenix Enforcer',
        'Elemental HERO Sunrise'
      ],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-06',
    deck: 'hero',
    opponent: 'branded',
    first: true,
    title: 'Sunrise with a Set Forbidden Droplet',
    hand: [ 'Polymerization', 'Elemental HERO Neos', 'Elemental HERO Stratos', 'Forbidden Droplet', 'Ash Blossom & Joyous Spring' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Fuse Neos and Stratos into Sunrise with Polymerization.',
        picks: [
          { act: /^Activate · Polymerization/ },
          { from: 64, cards: [ 'Elemental HERO Sunrise' ] },
          { from: 2, cards: [ 'Elemental HERO Neos', 'Elemental HERO Stratos' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Take the Miracle Fusion search from Sunrise.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Elemental HERO Sunrise/ }, { from: 1, cards: [ 'Miracle Fusion' ] }, { settle: true } ]
      },
      {
        caption: 'Set Forbidden Droplet in the back row.',
        picks: [ { act: /^Set · Forbidden Droplet/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Elemental HERO Sunrise' ],
      spells: [ 'Forbidden Droplet' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Miracle Fusion' ],
      grave: [ 'Elemental HERO Neos', 'Elemental HERO Stratos', 'Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-hero-t1-06-break',
    deck: 'branded',
    opponent: 'hero',
    first: false,
    title: 'Remove Droplet before you give it a monster to negate',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Polymerization', 'Elemental HERO Neos', 'Elemental HERO Stratos', 'Forbidden Droplet', 'Ash Blossom & Joyous Spring' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Fuse Neos and Stratos into Sunrise with Polymerization.',
        picks: [
          { act: /^Activate · Polymerization/, opp: true },
          { from: 64, cards: [ 'Elemental HERO Sunrise' ], opp: true },
          { from: 2, cards: [ 'Elemental HERO Neos', 'Elemental HERO Stratos' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Take the Miracle Fusion search from Sunrise.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Elemental HERO Sunrise/, opp: true },
          { from: 1, cards: [ 'Miracle Fusion' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Forbidden Droplet in the back row.',
        picks: [ { act: /^Set · Forbidden Droplet/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'While your field is empty, pay 1000 LP to banish the known Set Droplet.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ }, { from: 8, cards: [ 'Forbidden Droplet' ] }, { settle: true } ]
      },
      {
        caption: 'Normal Summon the original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/i }, { yes: false } ]
      },
      {
        caption: 'Fuse Sunrise and original Albaz into Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Fallen of Albaz', 'Elemental HERO Sunrise' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Cosmic Cyclone', 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring', 'Miracle Fusion' ],
      grave: [ 'Elemental HERO Neos', 'Elemental HERO Stratos', 'Polymerization', 'Elemental HERO Sunrise' ],
      banished: [ 'Forbidden Droplet' ]
    }
  },
  {
    id: 'opp-dtw-t1-01',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Ripper keeps both materials',
    hand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'Ash Blossom & Joyous Spring', 'Dark Time Wizard', 'Graceful & Skull Dice' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/ }, { from: 2, cards: [ 'K9-17 Izuna' ] } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/ }, { from: 1, cards: [ 'K9-ØØ Lupis' ] }, { settle: true } ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-17 "Ripper".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-17 "Ripper"/ },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'K9-17 "Ripper"' ],
      spells: [],
      hand: [ 'Dark Time Wizard', 'Graceful & Skull Dice', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'K9-ØØ Lupis' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-01-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Use Albaz’s on-field effect outside Ripper’s hand and Graveyard negate',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'Ash Blossom & Joyous Spring', 'Dark Time Wizard', 'Graceful & Skull Dice' ],
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/, opp: true }, { from: 2, cards: [ 'K9-17 Izuna' ], opp: true } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/, opp: true },
          { from: 1, cards: [ 'K9-ØØ Lupis' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-17 "Ripper".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-17 "Ripper"/, opp: true },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Normal Summon original Albaz and activate his effect on the field.',
        picks: [
          { act: /^Normal Summon · Fallen of Albaz/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Fallen of Albaz/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] }
        ]
      },
      {
        caption: 'Use the opposing Ripper as your separate Xyz material for Mirrorjade.',
        picks: [
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'K9-17 "Ripper"' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Super Polymerization', 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Dark Time Wizard', 'Graceful & Skull Dice', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'K9-ØØ Lupis', 'K9-17 "Ripper"', 'K9-17 Izuna', 'K9-66a Jokul' ],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-02',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Eldam and Swen combine into Totem Bird',
    hand: [ 'Radiant Typhoon Eldam', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Special Summon Eldam while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Eldam/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Eldam adds Swen from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Eldam/ },
          { from: 1, cards: [ 'Radiant Typhoon Swen' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/ },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Swen adds Radiant Typhoon Chant from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/ },
          { from: 1, cards: [ 'Radiant Typhoon Chant' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Use both WIND monsters to Xyz Summon Totem Bird.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Totem Bird/ },
          { cards: [ 'Radiant Typhoon Eldam', 'Radiant Typhoon Swen' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Totem Bird' ],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring', 'Radiant Typhoon Chant', 'Graceful & Skull Dice', 'Mulcharmy Fuwalos', 'Infinite Impermanence' ],
      grave: [],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-02-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Use a monster effect instead of feeding Totem Bird a Spell',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Radiant Typhoon Eldam', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    steps: [
      {
        caption: 'Special Summon Eldam while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Eldam/, opp: true },
          { act: /^Your Monster zone 2$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Eldam adds Swen from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Eldam/, opp: true },
          { from: 1, cards: [ 'Radiant Typhoon Swen' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/, opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Swen adds Radiant Typhoon Chant from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/, opp: true },
          { from: 1, cards: [ 'Radiant Typhoon Chant' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use both WIND monsters to Xyz Summon Totem Bird.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Totem Bird/, opp: true },
          { cards: [ 'Radiant Typhoon Eldam', 'Radiant Typhoon Swen' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Normal Summon Albaz. Totem Bird cannot negate this monster effect.',
        picks: [
          { act: /^Normal Summon · Fallen of Albaz/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Fallen of Albaz/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] }
        ]
      },
      {
        caption: 'Use Totem Bird and Albaz for Mirrorjade.',
        picks: [
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Totem Bird' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Super Polymerization', 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring', 'Radiant Typhoon Chant', 'Graceful & Skull Dice', 'Mulcharmy Fuwalos', 'Infinite Impermanence' ],
      grave: [ 'Totem Bird', 'Radiant Typhoon Swen', 'Radiant Typhoon Eldam' ],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-03',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Swen with a known Set Mystical Space Typhoon',
    hand: [ 'Radiant Typhoon Swen', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/ },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Swen adds Mystical Space Typhoon from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/ },
          { from: 1, cards: [ 'Mystical Space Typhoon' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Set Mystical Space Typhoon in the back row.',
        picks: [ { act: /^Set · Mystical Space Typhoon/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Radiant Typhoon Swen' ],
      spells: [ 'Mystical Space Typhoon' ],
      hand: [ 'Infinite Impermanence', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Ash Blossom & Joyous Spring' ],
      grave: [],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-03-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Force out their Typhoon while keeping your starter separate',
    hand: [
      'Cosmic Cyclone',
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Radiant Typhoon Swen', 'Ash Blossom & Joyous Spring', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/, opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Swen adds Mystical Space Typhoon from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/, opp: true },
          { from: 1, cards: [ 'Mystical Space Typhoon' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Mystical Space Typhoon in the back row.',
        picks: [ { act: /^Set · Mystical Space Typhoon/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Use Cosmic on the known Set Typhoon while your back row is empty.',
        picks: [
          { act: /^Activate · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Mystical Space Typhoon' ] },
          { act: /^Chain · Mystical Space Typhoon/, opp: true },
          { from: 8, cards: [ 'Cosmic Cyclone' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use The Fallen & The Virtuous to clear Swen; keep Branded Fusion in hand.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 4, cards: [ 'Radiant Typhoon Swen' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Aluber the Jester of Despia' ],
      grave: [ 'Cosmic Cyclone', 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Infinite Impermanence', 'Mulcharmy Fuwalos', 'Graceful & Skull Dice', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Radiant Typhoon Swen' ],
      banished: [ 'Mystical Space Typhoon' ]
    }
  },
  {
    id: 'opp-dtw-t1-04',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Ripper with a Set Infinite Impermanence',
    hand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'Infinite Impermanence', 'Dark Time Wizard', 'Graceful & Skull Dice' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/ }, { from: 2, cards: [ 'K9-17 Izuna' ] } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/ }, { from: 1, cards: [ 'K9-ØØ Lupis' ] }, { settle: true } ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-17 "Ripper".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-17 "Ripper"/ },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Set Infinite Impermanence in the back row.',
        picks: [ { act: /^Set · Infinite Impermanence/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'K9-17 "Ripper"' ],
      spells: [ 'Infinite Impermanence' ],
      hand: [ 'Dark Time Wizard', 'Graceful & Skull Dice' ],
      grave: [ 'K9-ØØ Lupis' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-04-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Use separate discards so Super Polymerization can follow Imperm',
    hand: [
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded in White',
      'Branded Fusion',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'Infinite Impermanence', 'Dark Time Wizard', 'Graceful & Skull Dice' ],
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/, opp: true }, { from: 2, cards: [ 'K9-17 Izuna' ], opp: true } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/, opp: true },
          { from: 1, cards: [ 'K9-ØØ Lupis' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-17 "Ripper".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-17 "Ripper"/, opp: true },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Infinite Impermanence in the back row.',
        picks: [ { act: /^Set · Infinite Impermanence/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Activate original Albaz by discarding Branded in White; Set Imperm targets him.',
        picks: [
          { act: /^Normal Summon · Fallen of Albaz/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Fallen of Albaz/ },
          { from: 2, cards: [ 'Branded in White' ] },
          { act: /^Chain · Infinite Impermanence/, opp: true },
          { from: 4, cards: [ 'Fallen of Albaz' ], opp: true }
        ]
      },
      {
        caption: 'Chain Super Polymerization with Ogre as a separate discard; use the two field monsters.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Fallen of Albaz', 'K9-17 "Ripper"' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Dark Time Wizard', 'Graceful & Skull Dice' ],
      grave: [ 'K9-ØØ Lupis', 'K9-17 "Ripper"', 'K9-17 Izuna', 'K9-66a Jokul', 'Infinite Impermanence' ],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-05',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Swen with a Set Dark Time Wizard',
    hand: [ 'Radiant Typhoon Swen', 'Dark Time Wizard', 'Ash Blossom & Joyous Spring', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/ },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i }
        ]
      },
      {
        caption: 'Swen adds Mystical Space Typhoon from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/ },
          { from: 1, cards: [ 'Mystical Space Typhoon' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Set Dark Time Wizard in the back row.',
        picks: [ { act: /^Set · Dark Time Wizard/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Radiant Typhoon Swen' ],
      spells: [ 'Dark Time Wizard' ],
      hand: [ 'Infinite Impermanence', 'Ash Blossom & Joyous Spring', 'Mystical Space Typhoon', 'Graceful & Skull Dice' ],
      grave: [],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-05-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Clear the known Set spell before building a field for the coin mode',
    hand: [
      'Cosmic Cyclone',
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Radiant Typhoon Swen', 'Dark Time Wizard', 'Ash Blossom & Joyous Spring', 'Graceful & Skull Dice', 'Infinite Impermanence' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Special Summon Swen while the other side has no back row.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · Radiant Typhoon Swen/, opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true }
        ]
      },
      {
        caption: 'Swen adds Mystical Space Typhoon from the Deck.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Radiant Typhoon Swen/, opp: true },
          { from: 1, cards: [ 'Mystical Space Typhoon' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Dark Time Wizard in the back row.',
        picks: [ { act: /^Set · Dark Time Wizard/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Pay 1000 LP to remove the known Set Dark Time Wizard before committing a monster.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ }, { from: 8, cards: [ 'Dark Time Wizard' ] }, { settle: true } ]
      },
      {
        caption: 'Remove Swen with The Fallen & The Virtuous; keep Branded Fusion for later.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 4, cards: [ 'Radiant Typhoon Swen' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Aluber the Jester of Despia' ],
      grave: [ 'Cosmic Cyclone', 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Infinite Impermanence', 'Ash Blossom & Joyous Spring', 'Mystical Space Typhoon', 'Graceful & Skull Dice' ],
      grave: [ 'Radiant Typhoon Swen' ],
      banished: [ 'Dark Time Wizard' ]
    }
  },
  {
    id: 'opp-dtw-t1-06',
    deck: 'dtw',
    opponent: 'branded',
    first: true,
    title: 'Jacks with Set Forced Release',
    hand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'K9-X Forced Release', 'Ash Blossom & Joyous Spring', 'Dark Time Wizard' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/ }, { from: 2, cards: [ 'K9-17 Izuna' ] } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [ { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/ }, { from: 1, cards: [ 'K9-ØØ Lupis' ] }, { settle: true } ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-66X "Jacks".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-66X "Jacks"/ },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { yes: false }
        ]
      },
      {
        caption: 'Set K9-X Forced Release in the back row.',
        picks: [ { act: /^Set · K9-X Forced Release/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'K9-66X "Jacks"' ],
      spells: [ 'K9-X Forced Release' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Dark Time Wizard' ],
      grave: [ 'K9-ØØ Lupis' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-dtw-t1-06-break',
    deck: 'branded',
    opponent: 'dtw',
    first: false,
    title: 'Draw out Forced Release before putting original Albaz down',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'K9-66a Jokul', 'K9-17 Izuna', 'K9-X Forced Release', 'Ash Blossom & Joyous Spring', 'Dark Time Wizard' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Reveal Jokul and Izuna to Special Summon both from hand.',
        picks: [ { act: /^Activate · K9-66a Jokul/, opp: true }, { from: 2, cards: [ 'K9-17 Izuna' ], opp: true } ]
      },
      {
        caption: 'Use Izuna to send Lupis from the Deck to the Graveyard.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · K9-17 Izuna/, opp: true },
          { from: 1, cards: [ 'K9-ØØ Lupis' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use both Level 5 monsters to Xyz Summon K9-66X "Jacks".',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · K9-66X "Jacks"/, opp: true },
          { cards: [ 'K9-66a Jokul', 'K9-17 Izuna' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { yes: false, opp: true }
        ]
      },
      {
        caption: 'Set K9-X Forced Release in the back row.',
        picks: [ { act: /^Set · K9-X Forced Release/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Cosmic targets the known Set card. Forced Release chains and turns Jacks into Werewolf.',
        picks: [
          { act: /^Activate · Cosmic Cyclone/ },
          { from: 8, cards: [ 'K9-X Forced Release' ] },
          { act: /^Chain · K9-X Forced Release/, opp: true },
          { from: 4, cards: [ 'K9-66X "Jacks"' ], opp: true },
          { from: 64, cards: [ 'K9-X "Werewolf"' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon the original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/i }, { yes: false } ]
      },
      {
        caption: 'Use Super Polymerization with Werewolf; it cannot answer this Spell.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Fallen of Albaz', 'K9-X "Werewolf"' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Cosmic Cyclone', 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring', 'Dark Time Wizard' ],
      grave: [ 'K9-ØØ Lupis', 'K9-X "Werewolf"', 'K9-17 Izuna', 'K9-66a Jokul', 'K9-66X "Jacks"' ],
      banished: [ 'K9-X Forced Release' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-09',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Rabbit and Comic Cat behind Toon Terror',
    hand: [ 'Toon World the Perfect World', 'Funny Dark Rabbit', 'Comic Cat', 'Toon Terror', 'Ash Blossom & Joyous Spring' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Normal Summon Rabbit and use the extra Normal Summon for Comic Cat.',
        picks: [
          { act: /^Normal Summon · Funny Dark Rabbit/ },
          { act: /^Your Monster zone 3$/i },
          { act: /^Normal Summon · Comic Cat/ },
          { act: /^Your Monster zone 4$/i }
        ]
      },
      {
        caption: 'Set Toon Terror in the back row.',
        picks: [ { act: /^Set · Toon Terror/ }, { act: /^Your Spell \/ Trap zone 2$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Funny Dark Rabbit', 'Comic Cat' ],
      spells: [ 'Toon Terror', 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-09-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Draw out Toon Terror, then banish Perfect Toon World',
    hand: [
      'Cosmic Cyclone',
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Toon World the Perfect World', 'Funny Dark Rabbit', 'Comic Cat', 'Toon Terror', 'Ash Blossom & Joyous Spring' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Normal Summon Rabbit and use the extra Normal Summon for Comic Cat.',
        picks: [
          { act: /^Normal Summon · Funny Dark Rabbit/, opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Normal Summon · Comic Cat/, opp: true },
          { act: /^Your Monster zone 4$/i, opp: true }
        ]
      },
      {
        caption: 'Set Toon Terror in the back row.',
        picks: [ { act: /^Set · Toon Terror/, opp: true }, { act: /^Your Spell \/ Trap zone 2$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Target Perfect Toon World with The Fallen & The Virtuous. Toon Terror negates it.',
        picks: [
          { act: /^Activate · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { act: /^Chain · Toon Terror/, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Pay 1000 LP to banish the Field Spell after Terror is spent.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Aluber the Jester of Despia' ],
      grave: [ 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous', 'Cosmic Cyclone' ],
      banished: []
    },
    oppExpect: {
      monsters: [ 'Funny Dark Rabbit', 'Comic Cat' ],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Toon Terror' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-10',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Toon Black Luster Soldier with Set Mind Scan',
    hand: [ 'Toon World the Perfect World', 'Comic Cat', 'Mind Scan', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Use Comic Cat to bring Toon Black Luster Soldier out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/ },
          { yes: false },
          { from: 4, cards: [ 'Comic Cat' ] },
          { from: 1, cards: [ 'Toon Black Luster Soldier' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Set Mind Scan in the back row.',
        picks: [ { act: /^Set · Mind Scan/ }, { act: /^Your Spell \/ Trap zone 3$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Toon Black Luster Soldier' ],
      spells: [ 'Mind Scan', 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [ 'Comic Cat' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-10-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Take away the escape before targeting the Soldier',
    hand: [
      'Cosmic Cyclone',
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Toon World the Perfect World', 'Comic Cat', 'Mind Scan', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Use Comic Cat to bring Toon Black Luster Soldier out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/, opp: true },
          { act: /^Your Monster zone 2$/i, opp: true },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/, opp: true },
          { yes: false, opp: true },
          { from: 4, cards: [ 'Comic Cat' ], opp: true },
          { from: 1, cards: [ 'Toon Black Luster Soldier' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Mind Scan in the back row.',
        picks: [ { act: /^Set · Mind Scan/, opp: true }, { act: /^Your Spell \/ Trap zone 3$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Banish Perfect Toon World first.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Destroy the exposed Soldier with The Fallen & The Virtuous.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 4, cards: [ 'Toon Black Luster Soldier' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Aluber the Jester of Despia' ],
      grave: [ 'Cosmic Cyclone', 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [ 'Mind Scan' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [ 'Comic Cat', 'Toon Black Luster Soldier' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-11',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Blue-Eyes Toon Dragon with Set Briefcase',
    hand: [ 'Toon World the Perfect World', 'Comic Cat', 'Toon Briefcase', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Use Comic Cat to bring Blue-Eyes Toon Dragon out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/ },
          { yes: false },
          { from: 4, cards: [ 'Comic Cat' ] },
          { from: 1, cards: [ 'Blue-Eyes Toon Dragon' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/ }, { act: /^Your Spell \/ Trap zone 3$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Blue-Eyes Toon Dragon' ],
      spells: [ 'Toon Briefcase', 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [ 'Comic Cat' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-11-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Clear the Toon before giving Briefcase a summon to catch',
    hand: [
      'Cosmic Cyclone',
      'The Fallen & The Virtuous',
      'Branded Fusion',
      'Branded in White',
      'Ghost Ogre & Snow Rabbit',
      'Aluber the Jester of Despia'
    ],
    oppHand: [ 'Toon World the Perfect World', 'Comic Cat', 'Toon Briefcase', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Use Comic Cat to bring Blue-Eyes Toon Dragon out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/, opp: true },
          { act: /^Your Monster zone 2$/i, opp: true },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/, opp: true },
          { yes: false, opp: true },
          { from: 4, cards: [ 'Comic Cat' ], opp: true },
          { from: 1, cards: [ 'Blue-Eyes Toon Dragon' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/, opp: true }, { act: /^Your Spell \/ Trap zone 3$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Banish Perfect Toon World to switch off its escape.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Destroy Blue-Eyes Toon Dragon before you summon anything.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · The Fallen & The Virtuous/ },
          { act: /^Destroy 1 face-up/ },
          { from: 64, cards: [ 'Titaniklad the Ash Dragon' ] },
          { from: 4, cards: [ 'Blue-Eyes Toon Dragon' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Branded Fusion', 'Branded in White', 'Ghost Ogre & Snow Rabbit', 'Aluber the Jester of Despia' ],
      grave: [ 'Cosmic Cyclone', 'Titaniklad the Ash Dragon', 'The Fallen & The Virtuous' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [ 'Toon Briefcase' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [ 'Comic Cat', 'Blue-Eyes Toon Dragon' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-12',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Red-Eyes and S:P Little Knight',
    hand: [ 'Toon World the Perfect World', 'The Black Stone of Legend', 'Evil Box', 'Toon Dark Magician', 'Ash Blossom & Joyous Spring' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Normal Summon Black Stone.',
        picks: [ { act: /^Normal Summon · The Black Stone of Legend/ }, { act: /^Your Monster zone 2$/i } ]
      },
      {
        caption: 'Tribute Black Stone to summon Red-Eyes Toon Dragon.',
        picks: [
          { act: /^Activate · The Black Stone of Legend/ },
          { from: 1, cards: [ 'Red-Eyes Toon Dragon' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Use Red-Eyes to bring Toon Dark Magician out of hand.',
        picks: [
          { act: /^Activate · Red-Eyes Toon Dragon/ },
          { yes: false },
          { from: 2, cards: [ 'Toon Dark Magician' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Special Summon Evil Box and skip its optional trap search.',
        picks: [
          { act: /^Activate · Evil Box/ },
          { yes: false },
          { act: /^Your Monster zone 4$/i },
          { act: /^Face-up Attack$/i },
          { yes: false },
          { settle: true }
        ]
      },
      {
        caption: 'Use Evil Box and Dark Magician to Link Summon S:P Little Knight.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · S:P Little Knight/ },
          { cards: [ 'Evil Box', 'Toon Dark Magician' ] },
          { act: /^Your Monster zone Extra 1$/i },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Red-Eyes Toon Dragon', 'S:P Little Knight' ],
      spells: [ 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [ 'The Black Stone of Legend', 'Toon Dark Magician', 'Evil Box' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-12-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Banish the Field Spell and fuse before S:P can respond',
    hand: [
      'Cosmic Cyclone',
      'Fallen of Albaz',
      'Super Polymerization',
      'Ghost Ogre & Snow Rabbit',
      'Branded Fusion',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Toon World the Perfect World', 'The Black Stone of Legend', 'Evil Box', 'Toon Dark Magician', 'Ash Blossom & Joyous Spring' ],
    side: { in: [ 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Normal Summon Black Stone.',
        picks: [ { act: /^Normal Summon · The Black Stone of Legend/, opp: true }, { act: /^Your Monster zone 2$/i, opp: true } ]
      },
      {
        caption: 'Tribute Black Stone to summon Red-Eyes Toon Dragon.',
        picks: [
          { act: /^Activate · The Black Stone of Legend/, opp: true },
          { from: 1, cards: [ 'Red-Eyes Toon Dragon' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Red-Eyes to bring Toon Dark Magician out of hand.',
        picks: [
          { act: /^Activate · Red-Eyes Toon Dragon/, opp: true },
          { yes: false, opp: true },
          { from: 2, cards: [ 'Toon Dark Magician' ], opp: true },
          { act: /^Your Monster zone 2$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Special Summon Evil Box and skip its optional trap search.',
        picks: [
          { act: /^Activate · Evil Box/, opp: true },
          { yes: false, opp: true },
          { act: /^Your Monster zone 4$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { yes: false, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use Evil Box and Dark Magician to Link Summon S:P Little Knight.',
        picks: [
          { act: /^(?:Special|Xyz|Link) Summon · S:P Little Knight/, opp: true },
          { cards: [ 'Evil Box', 'Toon Dark Magician' ], opp: true },
          { act: /^Your Monster zone Extra 1$/i, opp: true }
        ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Banish Perfect Toon World before relying on a Toon staying in place.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon the original Albaz and decline his optional effect.',
        picks: [ { act: /^Normal Summon · Fallen of Albaz/ }, { act: /^Your Monster zone 2$/i }, { yes: false } ]
      },
      {
        caption: 'Use Super Polymerization to fuse S:P and the original Albaz into Mirrorjade.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Super Polymerization/ },
          { from: 2, cards: [ 'Ghost Ogre & Snow Rabbit' ] },
          { from: 64, cards: [ 'Mirrorjade the Iceblade Dragon' ] },
          { from: 4, cards: [ 'Fallen of Albaz', 'S:P Little Knight' ] },
          { act: /^Your Monster zone 2$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Mirrorjade the Iceblade Dragon' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Cosmic Cyclone', 'Ghost Ogre & Snow Rabbit', 'Fallen of Albaz', 'Super Polymerization' ],
      banished: []
    },
    oppExpect: {
      monsters: [ 'Red-Eyes Toon Dragon' ],
      spells: [],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [ 'The Black Stone of Legend', 'Toon Dark Magician', 'Evil Box', 'S:P Little Knight' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-13',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Toon Dark Magician behind two traps',
    hand: [ 'Toon World the Perfect World', 'Comic Cat', 'Toon Rollback', 'Ash Blossom & Joyous Spring', 'Toon Briefcase' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Use Comic Cat to bring Toon Dark Magician out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/ },
          { yes: false },
          { from: 4, cards: [ 'Comic Cat' ] },
          { from: 1, cards: [ 'Toon Dark Magician' ] },
          { act: /^Your Monster zone 3$/i },
          { act: /^Face-up Attack$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Discard Toon Rollback for Dark Magician and add Toon Terror.',
        picks: [
          { act: /^Activate · Toon Dark Magician/ },
          { from: 2, cards: [ 'Toon Rollback' ] },
          { act: /add.*toon/i },
          { yes: false },
          { from: 1, cards: [ 'Toon Terror' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Terror in the back row.',
        picks: [ { act: /^Set · Toon Terror/ }, { act: /^Your Spell \/ Trap zone 2$/i }, { idle: true } ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/ }, { act: /^Your Spell \/ Trap zone 3$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Toon Dark Magician' ],
      spells: [ 'Toon Terror', 'Toon Briefcase', 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Comic Cat', 'Toon Rollback' ],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-13-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Use two Cosmic Cyclones against the counter and the Field Spell',
    hand: [
      'Cosmic Cyclone',
      'Cosmic Cyclone',
      'Aluber the Jester of Despia',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Toon World the Perfect World', 'Comic Cat', 'Toon Rollback', 'Ash Blossom & Joyous Spring', 'Toon Briefcase' ],
    side: { in: [ 'Cosmic Cyclone', 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos', 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Use Comic Cat to bring Toon Dark Magician out of the Deck.',
        picks: [
          { act: /^Normal Summon · Comic Cat/, opp: true },
          { act: /^Your Monster zone 2$/i, opp: true },
          { act: /^(?:Activate|Chain|Effect) · Comic Cat/, opp: true },
          { yes: false, opp: true },
          { from: 4, cards: [ 'Comic Cat' ], opp: true },
          { from: 1, cards: [ 'Toon Dark Magician' ], opp: true },
          { act: /^Your Monster zone 3$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Discard Toon Rollback for Dark Magician and add Toon Terror.',
        picks: [
          { act: /^Activate · Toon Dark Magician/, opp: true },
          { from: 2, cards: [ 'Toon Rollback' ], opp: true },
          { act: /add.*toon/i, opp: true },
          { yes: false, opp: true },
          { from: 1, cards: [ 'Toon Terror' ], opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Terror in the back row.',
        picks: [ { act: /^Set · Toon Terror/, opp: true }, { act: /^Your Spell \/ Trap zone 2$/i, opp: true } ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/, opp: true }, { act: /^Your Spell \/ Trap zone 3$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Your first Cosmic draws out Toon Terror while the World and Toon are both present.',
        picks: [
          { act: /^Activate · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { act: /^Chain · Toon Terror/, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Use the second Cosmic to banish the Field Spell and leave Briefcase for a safer window.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [],
      spells: [],
      hand: [ 'Aluber the Jester of Despia', 'Branded Fusion', 'Branded in White', 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Cosmic Cyclone', 'Cosmic Cyclone' ],
      banished: []
    },
    oppExpect: {
      monsters: [ 'Toon Dark Magician' ],
      spells: [ 'Toon Briefcase' ],
      hand: [ 'Ash Blossom & Joyous Spring' ],
      grave: [ 'Comic Cat', 'Toon Rollback', 'Toon Terror' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  },
  {
    id: 'opp-toonfriend-t1-14',
    deck: 'toonfriend',
    opponent: 'branded',
    first: true,
    title: 'Evil Box with Set Terror and Briefcase',
    hand: [ 'Toon World the Perfect World', 'Evil Box', 'Toon Briefcase', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    oppHand: [
      'Aluber the Jester of Despia',
      'Fallen of the White Dragon',
      'Ash Blossom & Joyous Spring',
      'The Fallen & The Virtuous',
      'Branded in White'
    ],
    steps: [
      { caption: 'Activate Perfect Toon World.', picks: [ { act: /^Activate · Toon World the Perfect World/ }, { settle: true } ] },
      {
        caption: 'Special Summon Evil Box and Set Toon Terror from the Deck.',
        picks: [
          { act: /^Activate · Evil Box/ },
          { act: /^Your Monster zone 4$/i },
          { act: /^Face-up Attack$/i },
          { yes: true },
          { from: 1, cards: [ 'Toon Terror' ] },
          { act: /^Set/i },
          { act: /^Your Spell \/ Trap zone 3$/i },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/ }, { act: /^Your Spell \/ Trap zone 4$/i }, { idle: true } ]
      }
    ],
    expect: {
      monsters: [ 'Evil Box' ],
      spells: [ 'Toon Terror', 'Toon Briefcase', 'Toon World the Perfect World' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [],
      banished: []
    },
    oppExpect: {
      monsters: [],
      spells: [],
      hand: [
        'Aluber the Jester of Despia',
        'Fallen of the White Dragon',
        'Ash Blossom & Joyous Spring',
        'The Fallen & The Virtuous',
        'Branded in White'
      ],
      grave: [],
      banished: []
    }
  },
  {
    id: 'opp-toonfriend-t1-14-break',
    deck: 'branded',
    opponent: 'toonfriend',
    first: false,
    title: 'Turn off Evil Box’s Toon status before summoning Aluber',
    hand: [
      'Cosmic Cyclone',
      'Cosmic Cyclone',
      'Aluber the Jester of Despia',
      'Branded Fusion',
      'Branded in White',
      'Ash Blossom & Joyous Spring'
    ],
    oppHand: [ 'Toon World the Perfect World', 'Evil Box', 'Toon Briefcase', 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
    side: { in: [ 'Cosmic Cyclone', 'Cosmic Cyclone' ], out: [ 'Mulcharmy Fuwalos', 'Mulcharmy Fuwalos' ] },
    steps: [
      {
        caption: 'Activate Perfect Toon World.',
        picks: [ { act: /^Activate · Toon World the Perfect World/, opp: true }, { settle: true } ]
      },
      {
        caption: 'Special Summon Evil Box and Set Toon Terror from the Deck.',
        picks: [
          { act: /^Activate · Evil Box/, opp: true },
          { act: /^Your Monster zone 4$/i, opp: true },
          { act: /^Face-up Attack$/i, opp: true },
          { yes: true, opp: true },
          { from: 1, cards: [ 'Toon Terror' ], opp: true },
          { act: /^Set/i, opp: true },
          { act: /^Your Spell \/ Trap zone 3$/i, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'Set Toon Briefcase in the back row.',
        picks: [ { act: /^Set · Toon Briefcase/, opp: true }, { act: /^Your Spell \/ Trap zone 4$/i, opp: true } ]
      },
      {
        caption: 'Your opponent ends the turn; draw and read the whole field.',
        picks: [ { act: /^End turn/, opp: true }, { idle: true } ]
      },
      {
        caption: 'Your first Cosmic Cyclone draws Toon Terror.',
        picks: [
          { act: /^Activate · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { act: /^Chain · Toon Terror/, opp: true },
          { settle: true }
        ]
      },
      {
        caption: 'The second Cosmic removes World, so Evil Box no longer counts as a Toon.',
        picks: [
          { act: /^(?:Activate|Chain|Effect) · Cosmic Cyclone/ },
          { from: 8, cards: [ 'Toon World the Perfect World' ] },
          { settle: true }
        ]
      },
      {
        caption: 'Normal Summon Aluber and add Branded Opening without giving Briefcase a legal activation.',
        picks: [
          { act: /^Normal Summon · Aluber the Jester of Despia/ },
          { act: /^Your Monster zone 2$/i },
          { act: /^(?:Activate|Chain|Effect) · Aluber the Jester of Despia/ },
          { from: 1, cards: [ 'Branded Opening' ] },
          { idle: true }
        ]
      }
    ],
    expect: {
      monsters: [ 'Aluber the Jester of Despia' ],
      spells: [],
      hand: [ 'Branded Fusion', 'Ash Blossom & Joyous Spring', 'Branded Opening', 'Branded in White' ],
      grave: [ 'Cosmic Cyclone', 'Cosmic Cyclone' ],
      banished: []
    },
    oppExpect: {
      monsters: [ 'Evil Box' ],
      spells: [ 'Toon Briefcase' ],
      hand: [ 'Ash Blossom & Joyous Spring', 'Toon Rollback' ],
      grave: [ 'Toon Terror' ],
      banished: [ 'Toon World the Perfect World' ]
    }
  }
];
export default OPP_T1;
export const held = [];
