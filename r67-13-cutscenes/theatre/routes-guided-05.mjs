// Authored by ChatGPT - pending Seto/team fact check
export default [{
  "id": "guided-05",
  "title": "Build a Chain and read it backwards",
  "deck": "branded",
  "opponent": "hero",
  "first": false,
  "hand": [
    "Fallen of Albaz",
    "Super Polymerization",
    "Ash Blossom & Joyous Spring",
    "Ghost Ogre & Snow Rabbit",
    "The Fallen & The Virtuous",
    "Mulcharmy Fuwalos"
  ],
  "oppHand": [
    "Fusion Destiny",
    "E - Emergency Call",
    "Forbidden Droplet",
    "Mulcharmy Fuwalos",
    "Elemental HERO Neos"
  ],
  "steps": [
    {
      "caption": "Watch their Fusion Destiny summon Phoenix Enforcer. Then your turn begins.",
      "picks": [
        {
          "act": /^Activate · Fusion Destiny/,
          "opp": true
        },
        {
          "cards": [
            "Destiny HERO - Destroyer Phoenix Enforcer"
          ],
          "from": 64,
          "opp": true
        },
        {
          "cards": [
            "Destiny HERO - Malicious",
            "Destiny HERO - Denier"
          ],
          "from": 1,
          "opp": true
        },
        {
          "act": /^Your Monster zone 1$/,
          "opp": true
        },
        {
          "act": /^Face-up Attack$/,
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
      "flow": "watch",
      "coach": null,
      "hint": null,
      "wrong": []
    },
    {
      "caption": "Normal Summon Fallen of Albaz. The lesson picks his zone.",
      "picks": [
        {
          "act": /^Normal Summon · Fallen of Albaz/
        },
        {
          "act": /^Your Monster zone 3$/
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 19,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Normal Summon · Fallen of Albaz"
        }
      }
    },
    {
      "caption": "Start Link 1 with Albaz. The lesson discards Ash. Watch Phoenix Enforcer answer as Link 2.",
      "picks": [
        {
          "act": /^(?:Activate|Chain) · Fallen of Albaz/
        },
        {
          "cards": [
            "Ash Blossom & Joyous Spring"
          ],
          "from": 2
        },
        {
          "act": /^(?:Activate|Chain) · Destiny HERO - Destroyer Phoenix Enforcer/,
          "opp": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 23,
        "prompt": "SELECT_EFFECTYN",
        "match": {
          "label": "Yes"
        }
      }
    },
    {
      "caption": "Chain Super Polymerization as Link 3. The lesson discards Ghost Ogre and picks Mirrorjade.",
      "picks": [
        {
          "act": /^(?:Activate|Chain) · Super Polymerization/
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
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 26,
        "prompt": "SELECT_CHAIN",
        "match": {
          "label": "Chain · Super Polymerization"
        }
      }
    },
    {
      "caption": "Choose Albaz as material. The lesson uses Phoenix Enforcer too, so Mirrorjade lands before Link 2 resolves.",
      "picks": [
        {
          "cards": [
            "Fallen of Albaz",
            "Destiny HERO - Destroyer Phoenix Enforcer"
          ],
          "from": 4
        },
        {
          "act": /^Your Monster zone 1$/
        },
        {
          "settle": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 32,
        "prompt": "SELECT_UNSELECT_CARD",
        "match": {
          "label": "Use · Fallen of Albaz"
        }
      }
    },
    {
      "caption": "Set The Fallen & The Virtuous for the next turn. The lesson picks the zone.",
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
        "responseIndex": 38,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Set · The Fallen & The Virtuous"
        }
      }
    }
  ],
  "expect": {
    "monsters": [
      "Mirrorjade the Iceblade Dragon"
    ],
    "spells": [
      "The Fallen & The Virtuous"
    ],
    "hand": [
      "Mulcharmy Fuwalos"
    ],
    "grave": [
      "Fallen of Albaz",
      "Ash Blossom & Joyous Spring",
      "Ghost Ogre & Snow Rabbit",
      "Super Polymerization"
    ]
  },
  "guided": {
    "end": {
      "monsterFaceUp": "Mirrorjade the Iceblade Dragon",
      "spellSet": "The Fallen & The Virtuous",
      "damage": 0
    }
  }
}];
