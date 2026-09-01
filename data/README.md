# Data — Cards

This directory contains the extracted card content.

## Files

| File | Description |
|---|---|
| `cards.json` | All 292 cards from v3, structured as JSON |
| `cards.schema.json` | JSON Schema for validation |
| `README.md` | This file |

## cards.json format

```json
{
  "id": "pt-about-001",
  "deck": "pt",
  "category": "about",
  "categoryLabel": "Über dich",
  "intensity": 2,
  "action": false,
  "question": "Was bist du heimlich richtig stolz auf, obwohl du kaum darüber redest?"
}
```

## Validation

```bash
# Node.js
node -e "const c=require('./cards.json'); console.log('Cards:', c.length)"

# Python
python3 -c "import json; c=json.load(open('cards.json')); print('Cards:', len(c))"
```

## Adding new cards

1. Add to `cards.json` with a unique `id` (use `deck-category-NNN` pattern)
2. Keep intensity honest — see `../docs/VISION.md`
3. Run a quick test: open `../src/talk-deeper-v3.html` (if loader is built) or validate against schema
