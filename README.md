# Deep Talk Couples

Ein Gesprächsspiel für zwei. Von leichten Fragen bis dahin, wo es unbequem wird.

## Status

🚧 **Early development** — wird gemeinsam mit David (v3 Baseline) und einem Co-Development-Agent weiterentwickelt.

## Was es ist

Self-hosted Couples-/Date-Spiel. Offline-fähig, kein Tracking, keine API-Calls, alles bleibt im Browser. Open Source, MIT-Lizenz.

## Inhalt (v3 Baseline)

- **3 Decks** mit ~290 Karten
  - **Pillow Talk** — über dich, Beziehung, Intimität
  - **Deep Talk** — persönlich, verletzlich, philosophisch
  - **Feuer** — Flirt, Dares, explizite Geständnisse
- **5 Intensitäts-Stufen** (1 = leicht → 5 = kompromisslos)
- **2 Spielmodi**: Geführte Session (3-Akt-Bogen) & Freies Spiel

## Quick start

```bash
# Just open in any modern browser
open src/talk-deeper-v3.html
```

Kein Build, kein Server, keine Dependencies. Single-file HTML.

## Roadmap

- [ ] Cards aus v3 in sauberes JSON-Format extrahieren (statt im JS-Array)
- [ ] I18N (English translation of base decks)
- [ ] Card-Editor für eigene Decks
- [ ] Multi-device-Sync via optionalem Backend
- [ ] Mehr als 1.000 Karten via community submissions
- [ ] Accessibility (Screen reader, reduced motion, high contrast)

## Contributing

Siehe [`AGENTS.md`](./AGENTS.md) für Agent-Workflows.
Issues + PRs willkommen.

## License

MIT — siehe [`LICENSE`](./LICENSE).
