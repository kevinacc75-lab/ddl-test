// Authored by ChatGPT - pending Seto/team fact check
export default [{
  "id": "guided-09",
  "title": "Build a threat and hold an answer",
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
    "Kashtira Fenrir",
    "Kashtira Riseheart",
    "Kashtira Birth",
    "Kashtira Ogre",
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
      "caption": "Let this Unicorn search through and watch for the follow-up.",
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
      "caption": "Chain Mirrorjade to banish Unicorn before Kashtiratheosis resolves.",
      "picks": [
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
        },
        {
          "act": /^(?:Activate|Chain) · Mirrorjade the Iceblade Dragon/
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
        "responseIndex": 57,
        "prompt": "SELECT_CHAIN",
        "match": {
          "label": "Chain · Mirrorjade the Iceblade Dragon"
        }
      }
    }
  ],
  "expect": {
    "monsters": [
      "Aluber the Jester of Despia",
      "Mirrorjade the Iceblade Dragon"
    ],
    "spells": [
      "The Fallen & The Virtuous"
    ],
    "grave": [
      "Branded Fusion",
      "Aluber the Jester of Despia",
      "Ghost Ogre & Snow Rabbit",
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
}];
