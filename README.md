# Deep Talk Couples

Ein Gesprächsspiel für zwei. Von leichten Fragen bis dahin, wo es unbequem wird.

**Spielen:** <https://deep-talk-couples.pages.dev> oder `index.html` herunterladen und öffnen.

![Fünf aufgefächerte Karten, von Hellgelb bis Dunkelrot](assets/share.png)

## Was es ist

Ein Handy liegt in der Mitte, eine Person liest vor, beide antworten. Je dunkler die Karte, desto tiefer die Frage.

- **396 Karten** auf Deutsch und Englisch: **Pillow Talk**, **Deep Talk**, **Feuer** (ab 18) und der Jahreswechsel
- **Fünf Stufen**: leicht, offen, persönlich, verletzlich, explizit
- **Abend beginnen**: 10, 20 oder 35 Karten, die langsam tiefer werden. Bevor es tiefer geht, fragt das Spiel nach.
- **Jahreswechsel** (Dezember und Januar auf der Startseite, sonst über `#2027`): zu zweit oder mit Freunden. Rückblick, Zwischenstand, Ausblick. Am Ende steht ein gemeinsamer Satz fürs neue Jahr auf dem Bild. Die Jahreszahlen stellen sich selbst um.
- **Frei ziehen**: Ihr wählt vor jeder Karte, wie tief sie sein soll.
- **Eigene Karten** schreiben, als Datei sichern und laden
- **Für beide Seiten**: Die Karte steht zweimal da, einmal für jede Seite des Tisches.

## Einverständnis

- Feuer kommt nur dazu, wenn beide zustimmen. Das gilt für einen Abend und wird nicht gespeichert.
- Ausziehen, Augenbinde und Rollenspiel lassen sich vorher ausschließen.
- „Nicht heute“ geht bei jeder Karte, ohne Grund. Keine Karte bestraft ein Nein.

## Datenschutz

Kein Konto, kein Tracking, keine fremden Server. Schriften und Karten stecken in der Datei, und eine Content Security Policy verbietet der Seite Verbindungen nach außen. Der Ko-fi-Link öffnet erst beim Antippen eine fremde Seite. Namen, gemerkte und eigene Karten und der Satz fürs neue Jahr liegen nur im Browser und lassen sich unter „Gemerkt“ löschen.

## Entwickeln

Kein Build, keine Abhängigkeiten. `index.html` enthält das ganze Spiel und läuft per Doppelklick.

Die Karten werden in `data/cards.json` gepflegt. Danach prüfen und in `index.html` übernehmen:

```bash
node tools/cards.mjs
```

`src/talk-deeper-v3.html` ist die frühere Version und bleibt lauffähig. Sie lädt noch Google Fonts und hat den alten Kartentext.

## Roadmap

- [x] Karten in JSON
- [x] Englische Übersetzung
- [x] Eigene Karten
- [x] Barrierefreiheit (Screenreader, Tastatur, reduzierte Bewegung)
- [x] Offline und installierbar
- [ ] Synchronisation zwischen Geräten über ein optionales, selbst gehostetes Backend
- [ ] Mehr als 1.000 Karten mit Beiträgen aus der Community

## Unterstützen

Das Spiel ist kostenlos und bleibt es. Wer mag, spendiert einen Kaffee: <https://ko-fi.com/davidschneiderbauer>

## Contributing

Siehe [`AGENTS.md`](./AGENTS.md) für Agent-Workflows.
Issues + PRs willkommen.

## License

MIT — siehe [`LICENSE`](./LICENSE).

Schriften: Young Serif und Familjen Grotesk, beide SIL Open Font License 1.1 (Lizenztexte in [`assets/fonts-license`](./assets/fonts-license)).
