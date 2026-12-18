// Läuft vor dem Veröffentlichen (npm run deploy-build): stoppt, wenn das Impressum leer ist oder noch Entwürfe/Platzhalter drin sind.
import fs from 'node:fs';
import { imprint } from './src/data/imprint.mjs';
const fehler = [];
if (!imprint.name || !imprint.city) fehler.push('Impressum: Name oder Wohnort fehlt in src/data/imprint.mjs');
for (const f of fs.readdirSync('src/pages', { recursive: true })) {
  if (!/\.(md|astro)$/.test(f)) continue;
  const t = fs.readFileSync('src/pages/' + f, 'utf8');
  if (/class="(draft|placeholder)"/.test(t)) fehler.push(`Entwurf oder Platzhalter in src/pages/${f}`);
}
if (fehler.length) { console.error('NICHT VERÖFFENTLICHT:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log('Prüfung OK');
