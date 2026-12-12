// Authored by ChatGPT - pending Seto/team fact check
export default [
  {
    "id": "guided-10",
    "title": "Play your first duel: set up and defend",
    "deck": "branded",
    "opponent": "kashtira",
    "first": true,
    "hand": [
      "Aluber the Jester of Despia",
      "The Fallen & The Virtuous",
      "Ghost Ogre & Snow Rabbit",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird"
    ],
    "oppHand": [
      "Kashtira Unicorn",
      "The Ascended of Thunder",
      "Kashtira Birth",
      "Kashtira Fenrir",
      "Waking the Dragon",
      "Macro Cosmos"
    ],
    "steps": [
      {
        "caption": "Normal Summon Aluber.",
        "picks": [
          {
            "act": /^Normal Summon · Aluber the Jester of Despia/
          },
          {
            "act": /^Your Monster zone 2$/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 0,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "Normal Summon · Aluber the Jester of Despia"
          }
        }
      },
      {
        "caption": "Aluber finds Branded Fusion.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · Aluber the Jester of Despia/
          },
          {
            "cards": [
              "Branded Fusion"
            ],
            "from": 1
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
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 10,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "Activate · Branded Fusion"
          }
        }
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
        "caption": "Set The Fallen & The Virtuous.",
        "picks": [
          {
            "act": /^Set · The Fallen & The Virtuous/
          },
          {
            "act": /^Your Spell \/ Trap zone 1$/
          },
          {
            "idle": true
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 30,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "Set · The Fallen & The Virtuous"
          }
        }
      },
      {
        "caption": "End the turn with two answers ready.",
        "picks": [
          {
            "act": /^End turn/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 34,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "End turn"
          }
        }
      },
      {
        "caption": "Let Unicorn search. Watch for the targeted summon Spell.",
        "picks": [
          {
            "act": /^Special Summon · Kashtira Unicorn/,
            "opp": true
          },
          {
            "act": /^Your Monster zone 1$/,
            "opp": true
          },
          {
            "act": /^Activate · Kashtira Unicorn/,
            "opp": true
          },
          {
            "act": /^Do not chain$/
          },
          {
            "cards": [
              "Kashtiratheosis"
            ],
            "from": 1,
            "opp": true
          },
          {
            "act": /^Special Summon · The Ascended of Thunder/,
            "opp": true
          },
          {
            "act": /^Your Monster zone 2$/,
            "opp": true
          },
          {
            "act": /^Activate · Kashtiratheosis/,
            "opp": true
          },
          {
            "cards": [
              "Kashtira Unicorn"
            ],
            "from": 4,
            "opp": true
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 49,
          "prompt": "SELECT_CHAIN",
          "match": {
            "label": "Do not chain"
          }
        }
      },
      {
        "caption": "Destroy Unicorn with your Set Spell.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · The Fallen & The Virtuous/
          },
          {
            "act": /^Destroy 1 face-up/
          },
          {
            "cards": [
              "Titaniklad the Ash Dragon"
            ],
            "from": 64
          },
          {
            "cards": [
              "Kashtira Unicorn"
            ],
            "from": 4
          },
          {
            "settle": true
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 64,
          "prompt": "SELECT_CHAIN",
          "match": {
            "label": "Chain · The Fallen & The Virtuous"
          }
        }
      }
    ],
    "expect": {
      "monsters": [
        "Mirrorjade the Iceblade Dragon",
        "Aluber the Jester of Despia"
      ],
      "spells": [],
      "grave": [
        "Branded Fusion",
        "The Fallen & The Virtuous",
        "Titaniklad the Ash Dragon"
      ],
      "hand": [
        "Ash Blossom & Joyous Spring",
        "Droll & Lock Bird"
      ]
    },
    "guided": {
      "end": {}
    }
  },
  {
    "id": "guided-10b",
    "title": "Play your first duel: close it out",
    "deck": "branded",
    "opponent": "kashtira",
    "first": true,
    "hand": [
      "Aluber the Jester of Despia",
      "The Fallen & The Virtuous",
      "Ghost Ogre & Snow Rabbit",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird"
    ],
    "oppHand": [
      "Kashtira Unicorn",
      "The Ascended of Thunder",
      "Kashtira Birth",
      "Kashtira Fenrir",
      "Waking the Dragon",
      "Macro Cosmos"
    ],
    "steps": [
      {
        "caption": "Normal Summon Aluber.",
        "picks": [
          {
            "act": /^Normal Summon · Aluber the Jester of Despia/
          },
          {
            "act": /^Your Monster zone 2$/
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "Aluber finds Branded Fusion.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · Aluber the Jester of Despia/
          },
          {
            "cards": [
              "Branded Fusion"
            ],
            "from": 1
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
        "caption": "Set The Fallen & The Virtuous.",
        "picks": [
          {
            "act": /^Set · The Fallen & The Virtuous/
          },
          {
            "act": /^Your Spell \/ Trap zone 1$/
          },
          {
            "idle": true
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "End the turn with two answers ready.",
        "picks": [
          {
            "act": /^End turn/
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "Let Unicorn search. Watch for the targeted summon Spell.",
        "picks": [
          {
            "act": /^Special Summon · Kashtira Unicorn/,
            "opp": true
          },
          {
            "act": /^Your Monster zone 1$/,
            "opp": true
          },
          {
            "act": /^Activate · Kashtira Unicorn/,
            "opp": true
          },
          {
            "act": /^Do not chain$/
          },
          {
            "cards": [
              "Kashtiratheosis"
            ],
            "from": 1,
            "opp": true
          },
          {
            "act": /^Special Summon · The Ascended of Thunder/,
            "opp": true
          },
          {
            "act": /^Your Monster zone 2$/,
            "opp": true
          },
          {
            "act": /^Activate · Kashtiratheosis/,
            "opp": true
          },
          {
            "cards": [
              "Kashtira Unicorn"
            ],
            "from": 4,
            "opp": true
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "Destroy Unicorn with your Set Spell.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · The Fallen & The Virtuous/
          },
          {
            "act": /^Destroy 1 face-up/
          },
          {
            "cards": [
              "Titaniklad the Ash Dragon"
            ],
            "from": 64
          },
          {
            "cards": [
              "Kashtira Unicorn"
            ],
            "from": 4
          },
          {
            "act": /^End turn/,
            "opp": true
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "Titaniklad Special Summons White Dragon.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · Titaniklad the Ash Dragon/
          },
          {
            "cards": [
              "Fallen of the White Dragon"
            ],
            "from": 1
          },
          {
            "act": /^Special Summon it/
          },
          {
            "act": /^Your Monster zone 3$/
          },
          {
            "act": /^Face-up Attack$/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 78,
          "prompt": "SELECT_OPTION",
          "match": {
            "label": "Special Summon it"
          }
        }
      },
      {
        "caption": "White Dragon brings out Incredible Ecclesia.",
        "picks": [
          {
            "act": /^(?:Activate|Chain) · Fallen of the White Dragon/
          },
          {
            "cards": [
              "Incredible Ecclesia, the Virtuous"
            ],
            "from": 1
          },
          {
            "act": /^Your Monster zone 4$/
          },
          {
            "act": /^Face-up Attack$/
          },
          {
            "idle": true
          }
        ],
        "flow": "watch"
      },
      {
        "caption": "Mirrorjade banishes The Ascended of Thunder.",
        "picks": [
          {
            "act": /^Activate · Mirrorjade the Iceblade Dragon/
          },
          {
            "cards": [
              "Rindbrumm the Striking Dragon"
            ],
            "from": 64
          },
          {
            "cards": [
              "The Ascended of Thunder"
            ],
            "from": 4
          },
          {
            "idle": true
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 94,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "Activate · Mirrorjade the Iceblade Dragon"
          }
        }
      },
      {
        "caption": "Enter Battle Phase.",
        "picks": [
          {
            "act": /^Enter Battle Phase/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 101,
          "prompt": "SELECT_IDLECMD",
          "match": {
            "label": "Enter Battle Phase"
          }
        }
      },
      {
        "caption": "Mirrorjade attacks directly for 3,000.",
        "picks": [
          {
            "act": /^Attack · Mirrorjade the Iceblade Dragon/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 103,
          "prompt": "SELECT_BATTLECMD",
          "match": {
            "label": "Attack · Mirrorjade the Iceblade Dragon"
          }
        }
      },
      {
        "caption": "Aluber attacks directly for 1,800.",
        "picks": [
          {
            "act": /^Attack · Aluber the Jester of Despia/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 118,
          "prompt": "SELECT_BATTLECMD",
          "match": {
            "label": "Attack · Aluber the Jester of Despia"
          }
        }
      },
      {
        "caption": "White Dragon’s direct attack finishes the duel.",
        "picks": [
          {
            "act": /^Attack · Fallen of the White Dragon/
          },
          {
            "act": /^Enter Main Phase 2/
          }
        ],
        "flow": "choice",
        "choiceAt": {
          "responseIndex": 133,
          "prompt": "SELECT_BATTLECMD",
          "match": {
            "label": "Attack · Fallen of the White Dragon"
          }
        }
      }
    ],
    "expect": {
      "monsters": [
        "Aluber the Jester of Despia",
        "Mirrorjade the Iceblade Dragon",
        "Fallen of the White Dragon",
        "Incredible Ecclesia, the Virtuous"
      ],
      "spells": [],
      "grave": [
        "Branded Fusion",
        "Aluber the Jester of Despia",
        "Ghost Ogre & Snow Rabbit",
        "The Fallen & The Virtuous",
        "Titaniklad the Ash Dragon",
        "Rindbrumm the Striking Dragon"
      ]
    },
    "guided": {
      "end": {}
    }
  }
];
