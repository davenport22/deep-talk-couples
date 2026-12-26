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
| `deck` | `pt` Pillow Talk, `dt` Deep Talk, `fr` Feuer, `ny` turn of the year (its own evening, never mixed in) |
| `intensity` | 1 light, 2 open, 3 personal, 4 vulnerable, 5 explicit (Feuer only; Feuer starts at 3) |
| `who` | `each`: the partner reads it aloud and both answer, so "ich/mir" is the reader. `one`: the person whose turn it is does it. `both`: you do it together |
| `{p}`, `{pd}` | The other person's name. `{pd}` is the German dative ("deinem Gegenüber" without names). Only with `who: "one"` |
| `{old}`, `{new}` | Only in deck `ny`: the year that ends and the year that starts. Never write a year into a card. The deck has three parts, `back`, `now` and `ahead`, dealt in that order |
| `tags` | `couple` needs shared history and is left out for people who just met and for friends. `group` is only dealt when friends play the turn of the year. `undress`, `blindfold`, `roleplay` can be excluded before playing. `closer` is only dealt as the last card |
| `seconds` | Adds a timer |

## Writing cards

- No gender, orientation or relationship status assumed. Use `{p}` or "ich/mir", never "sie" or "er" for the partner.
- Nothing may punish a no. If a card gives one person control, the other sets the limits first.
- One question per card, answerable with a story rather than a yes.

## Finding new questions

1. **Collect the moment, not the wording.** When a post, a list or a talk with friends makes you stop, note the topic and why it hit. Other people's lists are protected as collections and mostly generic, so never copy their sentences.
2. **Look for gaps.** Count the cards per category and level in `cards.json`. Topics that are thin or missing: money, workload at home, jealousy, health, growing older, long distance, children (with or without the wish for them).
3. **Write one card and test it.** Would you want to answer it yourself? Does the answer need a story? Could it hurt when somebody says no? Is it already here in other words?
4. **Watch what gets skipped.** The game does not track anything, so ask: which card did you put back, which one did you talk about longest?
5. **Seasons bring the topics.** Turn of the year, Valentine's Day, summer holidays, an anniversary, moving in together.
