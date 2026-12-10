// Authored by ChatGPT - pending Seto/team fact check
export default [{
  "id": "guided-06",
  "title": "Save Ash for the play that matters",
  "deck": "branded",
  "opponent": "blueeyes",
  "first": false,
  "hand": [
    "Ash Blossom & Joyous Spring",
    "Aluber the Jester of Despia",
    "Mulcharmy Fuwalos",
    "Ghost Ogre & Snow Rabbit",
    "The Fallen & The Virtuous",
    "Fallen of the White Dragon"
  ],
  "oppHand": [
    "Sage with Eyes of Blue",
    "Roar of the Blue-Eyed Dragons",
    "Blue-Eyes White Dragon",
    "Maiden of White",
    "Infinite Impermanence"
  ],
  "steps": [
    {
      "caption": "Pass on Sage. It searches Effect Veiler; you keep Ash.",
      "picks": [
        {
          "act": /^Normal Summon · Sage with Eyes of Blue/,
          "opp": true
        },
        {
          "act": /^Your Monster zone 1$/,
          "opp": true
        },
        {
          "act": /^(?:Activate|Chain) · Sage with Eyes of Blue/,
          "opp": true
        },
        {
          "act": /^Do not chain$/
        },
        {
          "cards": [
            "Effect Veiler"
          ],
          "from": 1,
          "opp": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 7,
        "prompt": "SELECT_CHAIN",
        "match": {
          "label": "Do not chain"
        }
      }
    },
    {
      "caption": "Chain Ash to Roar. They end their turn without summoning Blue-Eyes.",
      "picks": [
        {
          "act": /^Activate · Roar of the Blue-Eyed Dragons/,
          "opp": true
        },
        {
          "act": /^(?:Activate|Chain) · Ash Blossom & Joyous Spring/
        },
        {
          "settle": true
        },
        {
          "act": /^End turn/,
          "opp": true
        },
        {
          "idle": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 14,
        "prompt": "SELECT_CHAIN",
        "match": {
          "label": "Chain · Ash Blossom & Joyous Spring"
        }
      }
    },
    {
      "caption": "Normal Summon Aluber. The lesson picks its zone.",
      "picks": [
        {
          "act": /^Normal Summon · Aluber the Jester of Despia$/
        },
        {
          "act": /^Your Monster zone 2$/
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 26,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Normal Summon · Aluber the Jester of Despia"
        }
      }
    },
    {
      "caption": "Use Aluber’s effect. The lesson picks Branded Fusion. The opponent does not use Veiler in this drill.",
      "picks": [
        {
          "act": /^(?:Activate|Chain) · Aluber the Jester of Despia/
        },
        {
          "cards": [
            "Branded Fusion"
          ],
          "from": 1
        },
        {
          "idle": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 30,
        "prompt": "SELECT_EFFECTYN",
        "match": {
          "label": "Yes"
        }
      }
    },
    {
      "caption": "Set The Fallen & The Virtuous. The lesson picks its zone.",
      "picks": [
        {
          "act": /^Set · The Fallen & The Virtuous$/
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
        "responseIndex": 36,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Set · The Fallen & The Virtuous"
        }
      }
    }
  ],
  "expect": {
    "monsters": [
      "Aluber the Jester of Despia"
    ],
    "spells": [
      "The Fallen & The Virtuous"
    ],
    "grave": [
      "Ash Blossom & Joyous Spring"
    ],
    "hand": [
      "Mulcharmy Fuwalos",
      "Ghost Ogre & Snow Rabbit",
      "Fallen of the White Dragon",
      "Branded Fusion"
    ]
  },
  "guided": {
    "end": {
      "monsterFaceUp": "Aluber the Jester of Despia",
      "spellSet": "The Fallen & The Virtuous",
      "damage": 0
    }
  }
}];
