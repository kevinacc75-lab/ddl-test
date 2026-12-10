// Authored by ChatGPT - pending Seto/team fact check
export default [{
  "id": "guided-08",
  "title": "Choose an attack that deals damage",
  "deck": "branded",
  "opponent": "blueeyes",
  "first": false,
  "hand": [
    "Branded Fusion",
    "Aluber the Jester of Despia",
    "Blazing Cartesia, the Virtuous",
    "Ghost Ogre & Snow Rabbit",
    "The Fallen & The Virtuous",
    "Ash Blossom & Joyous Spring"
  ],
  "oppHand": [
    "Primite Lordly Lode",
    "Primite Dragon Ether Beryl",
    "Maiden of White",
    "Effect Veiler",
    "Infinite Impermanence"
  ],
  "steps": [
    {
      "caption": "Azure summons Blue-Eyes in Defense Position.",
      "picks": [
        {
          "act": /^Activate · Primite Lordly Lode/,
          "opp": true
        },
        {
          "cards": [
            "Primite Dragon Ether Beryl"
          ],
          "from": 1,
          "opp": true
        },
        {
          "act": /^Activate · Primite Lordly Lode/,
          "opp": true
        },
        {
          "act": /^Blue-Eyes White Dragon$/,
          "opp": true
        },
        {
          "cards": [
            "Blue-Eyes White Dragon"
          ],
          "from": 1,
          "opp": true
        },
        {
          "act": /^Your Monster zone 3$/,
          "opp": true
        }
      ],
      "flow": "watch"
    },
    {
      "caption": "Azure Normal Summons Ether Beryl in Attack Position.",
      "picks": [
        {
          "act": /^Normal Summon · Primite Dragon Ether Beryl/,
          "opp": true
        },
        {
          "act": /^Your Monster zone 1$/,
          "opp": true
        },
        {
          "yes": false,
          "opp": true
        },
        {
          "act": /^End turn/,
          "opp": true
        },
        {
          "idle": true
        }
      ],
      "flow": "watch"
    },
    {
      "caption": "Branded Fusion makes Lubellion.",
      "picks": [
        {
          "act": /^Activate · Branded Fusion/
        },
        {
          "cards": [
            "Lubellion the Searing Dragon"
          ],
          "from": 64
        },
        {
          "cards": [
            "Fallen of the White Dragon",
            "Aluber the Jester of Despia"
          ],
          "from": 1
        },
        {
          "act": /^Your Monster zone 4$/
        }
      ],
      "flow": "watch"
    },
    {
      "caption": "Lubellion turns into Mirrorjade.",
      "picks": [
        {
          "act": /^(?:Activate|Chain) · Lubellion the Searing Dragon/
        },
        {
          "cards": [
            "Ghost Ogre & Snow Rabbit"
          ],
          "from": 2
        },
        {
          "cards": [
            "Mirrorjade the Iceblade Dragon"
          ],
          "from": 64
        },
        {
          "cards": [
            "Lubellion the Searing Dragon",
            "Fallen of the White Dragon"
          ]
        },
        {
          "act": /^Your Monster zone 1$/
        },
        {
          "idle": true
        }
      ],
      "flow": "watch"
    },
    {
      "caption": "Check both enemy monsters, then enter Battle Phase.",
      "picks": [
        {
          "act": /^Enter Battle Phase/
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 48,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Enter Battle Phase"
        }
      }
    },
    {
      "caption": "Declare Mirrorjade’s attack. The drill chooses Ether Beryl for 1,400 damage.",
      "picks": [
        {
          "act": /^Attack · Mirrorjade the Iceblade Dragon/
        },
        {
          "cards": [
            "Primite Dragon Ether Beryl"
          ],
          "from": 4
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 51,
        "prompt": "SELECT_BATTLECMD",
        "match": {
          "label": "Attack · Mirrorjade the Iceblade Dragon"
        }
      }
    },
    {
      "picks": [
        {
          "act": /^Enter Main Phase 2/
        },
        {
          "idle": true
        }
      ],
      "caption": "Enter Main Phase 2 and check both LP totals.",
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 67,
        "prompt": "SELECT_BATTLECMD",
        "match": {
          "label": "Enter Main Phase 2"
        }
      }
    }
  ],
  "expect": {
    "monsters": [
      "Mirrorjade the Iceblade Dragon"
    ],
    "spells": [],
    "grave": [
      "Branded Fusion",
      "Aluber the Jester of Despia",
      "Ghost Ogre & Snow Rabbit"
    ]
  },
  "guided": {
    "end": {}
  }
}];
