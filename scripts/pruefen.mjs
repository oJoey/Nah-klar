// Vor der Veröffentlichung: npm run pruefen. Meldet fehlende Angaben, sichtbare Platzhalter und tote interne Links in dist/.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dateien = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? dateien(join(d, e.name)) : [join(d, e.name)]));
if (!existsSync('dist')) { console.error('Bitte zuerst „npm run build“ ausführen.'); process.exit(1); }
const seiten = dateien('dist').filter((f) => f.endsWith('.html'));
const ids = new Map();
const idsVon = (f) => ids.get(f) ?? ids.set(f, new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))).get(f);
const fehler = [];
for (const f of seiten) {
  const html = readFileSync(f, 'utf8');
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  for (const [p] of text.matchAll(/\[[A-ZÄÖÜ][A-ZÄÖÜ ,]+\]|Platzhalter:/g)) fehler.push(`${f}: Platzhalter ${p}`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fehler.push(`${f}: nicht genau eine h1`);
  for (const [, ziel] of html.matchAll(/href="([/#][^"]*)"/g)) {
    const [pfad, anker] = ziel.replaceAll('&amp;', '&').split('#');
    const p = pfad.split('?')[0];
    const datei = p === '' ? f : join('dist', p.endsWith('/') ? `${p}index.html` : p);
    if (!existsSync(datei)) fehler.push(`${f}: toter Link ${ziel}`);
    else if (anker && datei.endsWith('.html') && !idsVon(datei).has(anker)) fehler.push(`${f}: Anker fehlt ${ziel}`);
  }
}
const gesperrt = readFileSync('dist/index.html', 'utf8').includes('noindex');
if (gesperrt) console.log('Pflichtangaben fehlen (siehe Ausgabe von „npm run build“). Die Seite steht deshalb auf noindex.');
console.log(fehler.length ? [...new Set(fehler)].join('\n') : `${seiten.length} Seiten geprüft: keine Platzhalter, keine toten Links.`);
process.exit(fehler.length || gesperrt ? 1 : 0);
