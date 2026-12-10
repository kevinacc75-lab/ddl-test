// Authored by ChatGPT - pending Seto/team fact check
export default [{
  "id": "guided-07",
  "title": "Set a Quick-Play for their turn",
  "deck": "branded",
  "opponent": "blueeyes",
  "first": true,
  "hand": [
    "Aluber the Jester of Despia",
    "The Fallen & The Virtuous",
    "Ghost Ogre & Snow Rabbit",
    "Ash Blossom & Joyous Spring",
    "Droll & Lock Bird"
  ],
  "oppHand": [
    "Primite Lordly Lode",
    "Sage with Eyes of Blue",
    "Maiden of White",
    "Blue-Eyes White Dragon",
    "Effect Veiler",
    "Infinite Impermanence"
  ],
  "steps": [
    {
      "caption": "Set The Fallen & The Virtuous. The lesson picks the zone.",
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
        "responseIndex": 0,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "Set · The Fallen & The Virtuous"
        }
      }
    },
    {
      "caption": "End your turn. The Quick-Play is now ready for their turn.",
      "picks": [
        {
          "act": /^End turn/
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 4,
        "prompt": "SELECT_IDLECMD",
        "match": {
          "label": "End turn"
        }
      }
    },
    {
      "caption": "Chain the Set Quick-Play to Lordly Lode. The lesson sends Titaniklad and destroys Lode.",
      "picks": [
        {
          "act": /^Activate · Primite Lordly Lode/,
          "opp": true
        },
        {
          "act": /^Your Spell \/ Trap zone 2$/,
          "opp": true
        },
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
            "Primite Lordly Lode"
          ],
          "from": 8
        },
        {
          "settle": true
        }
      ],
      "flow": "choice",
      "choiceAt": {
        "responseIndex": 10,
        "prompt": "SELECT_CHAIN",
        "match": {
          "label": "Chain · The Fallen & The Virtuous"
        }
      }
    }
  ],
  "expect": {
    "monsters": [],
    "spells": [],
    "grave": [
      "The Fallen & The Virtuous",
      "Titaniklad the Ash Dragon"
    ],
    "hand": [
      "Aluber the Jester of Despia",
      "Ghost Ogre & Snow Rabbit",
      "Ash Blossom & Joyous Spring",
      "Droll & Lock Bird"
    ]
  },
  "guided": {
    "end": {}
  }
}];
