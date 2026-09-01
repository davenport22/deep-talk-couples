# Vision

Why this project exists and where it's going.

## Problem

Most couples card games / date-night apps:
- Cost money
- Require accounts
- Track you
- Lock content behind paywalls
- Are ad-supported
- Aren't customizable

## What we want

- A couples conversation game that's:
  - **Free** (MIT, open source)
  - **Private** (no tracking, no accounts, no remote)
  - **Honest** (intensity levels mean what they say)
  - **Hackable** (you can edit the cards, the colors, the flow)
  - **Bigger than one person** (community contributions welcome)

## Content principles

- 5 intensity levels, **honest labeling**. A 4 card is verletzlich, a 5 card is explicit. No bait-and-switch.
- Every card has a category (about, past, relationship, flirt, dare, ...) and an intensity. Always.
- "Action" cards (touch, undress, perform) are clearly flagged. They appear only when intensity is explicitly set to 3+.
- No cards that require specific gender, orientation, or relationship status.

## Technical principles

- v3 ships as a single HTML file. Don't break that.
- When we eventually split (cards in JSON, logic in JS), the single-file build must keep working.
- Performance: sub-100ms to flip a card. No frameworks, no bundlers.
- Mobile-first: most couples will play this on a phone.

## Where this could go

- **v1.0** — split cards into JSON, add an editor
- **v2.0** — community-submitted cards, simple moderation
- **v3.0+** — optional self-hosted sync, PWA, accessibility

Not on the roadmap: accounts, ads, "premium" tiers, engagement metrics, anything that makes this a SaaS.
