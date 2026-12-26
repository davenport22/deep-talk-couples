# Cards

`cards.json` is the source for every card. `index.html` carries a copy so it runs on its own.

## Changing or adding cards

1. Edit `cards.json`. New ids follow `deck-category-NNN`; never reuse an old id.
2. Run `node tools/cards.mjs`. It checks every card and updates `index.html`.
3. Open `index.html` and look at the card.

## Fields

```json
{
  "id": "fr-flirt-017",
  "deck": "fr",
  "category": "flirt",
  "categoryLabel": "Flirt",
  "categoryLabelEn": "Flirt",
  "intensity": 4,
  "action": true,
  "who": "one",
  "question": "Küss {p}, aber fang nicht an den Lippen an.",
  "questionEn": "Kiss {p}, but don’t start with the lips."
}
```

| Field | Meaning |
|---|---|
| `deck` | `pt` Pillow Talk, `dt` Deep Talk, `fr` Feuer |
| `intensity` | 1 light, 2 open, 3 personal, 4 vulnerable, 5 explicit (Feuer only; Feuer starts at 3) |
| `who` | `each`: the partner reads it aloud and both answer, so "ich/mir" is the reader. `one`: the person whose turn it is does it. `both`: you do it together |
| `{p}`, `{pd}` | The other person's name. `{pd}` is the German dative ("deinem Gegenüber" without names). Only with `who: "one"` |
| `tags` | `couple` needs shared history and is left out for people who just met. `undress`, `blindfold`, `roleplay` can be excluded before playing. `closer` is only dealt as the last card |
| `seconds` | Adds a timer |

## Writing cards

- No gender, orientation or relationship status assumed. Use `{p}` or "ich/mir", never "sie" or "er" for the partner.
- Nothing may punish a no. If a card gives one person control, the other sets the limits first.
- One question per card, answerable with a story rather than a yes.
