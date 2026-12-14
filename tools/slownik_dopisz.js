// Dopisuje tłumaczenia PL do const PL (jedna linia JSON) w reference/energy-map.html; istniejących różnych tłumaczeń
// nie nadpisuje (chyba że --nadpisz). Przeniesione z SURGITOME (lab-tools/surgitome/slownik_dopisz.js), kierunek EN → PL.
// Użycie: node tools/slownik_dopisz.js nowe.json [--nadpisz]   (plik: { "klucz EN z # zamiast liczb": "PL", ... }; puste wartości pomijane)
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'reference/energy-map.html'), force = process.argv.includes('--nadpisz');
const lines = fs.readFileSync(f, 'utf8').split('\n'), i = lines.findIndex(l => l.startsWith('const PL = {'));
if (i < 0) { console.error('brak linii „const PL = {...};” w', f); process.exit(1); }
const l = lines[i], D = JSON.parse(l.slice(l.indexOf('{'), l.lastIndexOf('}') + 1)), N = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let n = 0, z = 0;
for (const k in N) {
  if (!N[k]) continue;
  if (k in D && D[k] !== N[k] && !force) { console.log('KONFLIKT (zostawiam stare):', k); continue; }
  if (k in D) { if (D[k] !== N[k]) z++; } else n++;
  D[k] = N[k];
}
lines[i] = 'const PL = {' + Object.entries(D).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(', ') + '};';
fs.writeFileSync(f, lines.join('\n')); console.log('dodano', n, force ? '· zmieniono ' + z : '', '· razem', Object.keys(D).length);
