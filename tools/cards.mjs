#!/usr/bin/env node
// Checks data/cards.json and copies it into index.html, which must run on its own.
//   node tools/cards.mjs           check and embed
//   node tools/cards.mjs --check   check only; fails if index.html is out of date
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8');
const cards = JSON.parse(read('data/cards.json')), schema = JSON.parse(read('data/cards.schema.json'));
const props = schema.properties, bad = [], ids = new Set(), texts = new Set();
for (const c of cards) {
  const err = m => bad.push(`${c.id ?? JSON.stringify(c)}: ${m}`);
  for (const k of schema.required) if (c[k] === undefined) err(`missing "${k}"`);
  for (const [k, v] of Object.entries(c)) {
    const p = props[k]; if (!p) { err(`unknown field "${k}"`); continue; }
    if (p.enum && !p.enum.includes(v)) err(`"${k}" is ${v}`);
    if (p.type === 'integer' && !(Number.isInteger(v) && v >= p.minimum && v <= p.maximum)) err(`"${k}" is ${v}`);
    if (p.type === 'string' && (typeof v !== 'string' || v.length < (p.minLength ?? 1) || p.pattern && !new RegExp(p.pattern).test(v))) err(`"${k}" is not valid`);
    if (p.type === 'boolean' && typeof v !== 'boolean') err(`"${k}" is not true or false`);
    if (p.type === 'array' && !(Array.isArray(v) && v.every(x => p.items.enum.includes(x)))) err(`"${k}" is not valid`);
  }
  if (ids.has(c.id)) err('id used twice'); ids.add(c.id);
  if (texts.has(c.question)) err('question used twice'); texts.add(c.question);
  // Content rules from docs/VISION.md and AGENTS.md
  if (c.deck === 'fr' && c.intensity < 3) err('Feuer starts at intensity 3');
  if (c.deck !== 'fr' && c.intensity > 4) err('intensity 5 is explicit and belongs to Feuer');
  const slot = s => /\{pd?\}/.test(s ?? '');
  if ((slot(c.question) || slot(c.questionEn)) && c.who !== 'one') err('{p} only works with who "one"');
  if (/\{(?!(pd?|old|new)\})/.test(c.question + c.questionEn)) err('unknown placeholder');
  if (c.deck !== 'ny' && /\{(old|new)\}/.test(c.question + c.questionEn)) err('{old} and {new} only work in deck ny');
  if (c.deck !== 'ny' && c.tags?.includes('group')) err('tag "group" only works in deck ny');
  if (c.deck === 'ny' && !['back', 'now', 'ahead'].includes(c.category)) err('deck ny has the parts back, now and ahead');
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const html = read('index.html');
const data = '[\n' + cards.map(c => JSON.stringify(c).replace(/</g, '\\u003c')).join(',\n') + '\n]';
const next = html.replace(/(<script type="application\/json" id="cards">)[\s\S]*?(<\/script>)/, (_, a, b) => a + data + b);
if (process.argv.includes('--check')) {
  if (next !== html) { console.error('index.html is out of date. Run: node tools/cards.mjs'); process.exit(1); }
} else if (next !== html) writeFileSync(new URL('index.html', root), next);
console.log(`${cards.length} cards OK`);
