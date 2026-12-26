# AGENTS.md — Deep Talk Couples

Working agreement for AI agents (and humans) collaborating on this repo.

## Repo purpose

Couples conversation game — open source, self-hosted, privacy-first. Co-developed by David + a long-running AI agent. Any contributor (human or agent) follows these rules.

## Branch & commit rules

- **Branch naming**: `feat/<short-desc>`, `fix/<short-desc>`, `chore/<short-desc>`, `agent/<model-name>/<desc>` for agent-driven work
- **Commit messages**: imperative, ≤ 72 char subject, body explains *why*
- **One concern per commit** — no "fix typo + bump version + reformat" mega-commits
- **Never force-push to main**

## Project structure

```
deep-talk-couples/
├── index.html            # The game (single file, runnable, served by GitHub Pages)
├── sw.js, manifest.webmanifest, assets/   # Offline support, icons, share image
├── data/
│   ├── cards.json           # All cards, DE + EN. Edit here, never in index.html
│   ├── cards.schema.json    # Field definitions
│   └── README.md
├── tools/cards.mjs       # Checks the cards and embeds them into index.html
├── src/
│   └── talk-deeper-v3.html  # Earlier version, kept runnable
├── docs/                 # Design notes, vision, content guidelines
└── AGENTS.md             # This file
```

## Code conventions

- **v3 baseline** stays runnable at all times — don't break the single-file experience
- **No build step** unless we explicitly decide on one in an issue. After editing `data/cards.json`, run `node tools/cards.mjs` to check the cards and copy them into `index.html`
- **No npm dependencies** without an issue explaining why
- **Content changes** go through PR review (the cards are the product)
- **Privacy non-negotiable**: no analytics, no remote calls, no third-party scripts

## What an agent should do on a task

1. **Read this file** before doing anything
2. **Check open issues + current PRs** — don't duplicate work
3. **Read the relevant code** before editing
4. **Make the change**
5. **Verify it runs** (open the HTML, or run the test)
6. **Commit with a clear message**
7. **Open or update a PR** with what changed + why

## Content guidelines (for cards)

- German first, English optional
- Intensity levels must be honest — 4 and 5 are not for everyone
- No slurs, no bigotry, no coercion language
- "Special" actions (blow, push, undress) require an `act: true` flag and explicit opt-in via intensity setting

## Communication

- Issues for new ideas, bugs, proposals
- PRs for code/content changes (small + reviewable)
- Discussions for open-ended questions about vision

## License

MIT. All contributions licensed under MIT unless explicitly noted.
