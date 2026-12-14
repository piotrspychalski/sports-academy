// Wersja PL Akademii: słownik const PL w szkicu (klucz EN z # zamiast liczb → tłumaczenie).
// Liczby w tłumaczeniu biorą się tylko z tekstu źródłowego (# / #= / {n}), więc test pilnuje, żeby każde tłumaczenie
// miało tyle samo miejsc na liczby co klucz i nie wpisywało własnych liczb. Pełne pokrycie tekstów sprawdza
// tools/zbierz_teksty.py (Chrome); tu: składnia, liczby, przełącznik i wymuszony EN w ramce studia.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), errors = [];
const html = fs.readFileSync(path.join(R, 'dist/index.html'), 'utf8');
const line = html.split('\n').find(l => l.startsWith('const PL = {'));
let PL = {};
if (!line) errors.push('brak słownika „const PL = {...};”');
else try { PL = JSON.parse(line.slice(line.indexOf('{'), line.lastIndexOf('}') + 1)); } catch (e) { errors.push('słownik PL to nie JSON: ' + e.message); }
const NUM = /(?<![\p{L}\d.,])\d+(?:,\d{3})*(?:\.\d+)?(?![\p{L}\d])/gu;
for (const [k, v] of Object.entries(PL)) {
  const n = (k.match(/#/g) || []).length;
  if (NUM.test(k)) errors.push(`klucz z liczbą zamiast #: „${k.slice(0, 60)}”`);
  NUM.lastIndex = 0;
  if (typeof v !== 'string' || !v.trim()) { errors.push(`puste tłumaczenie: „${k.slice(0, 60)}”`); continue; }
  const seq = (v.replace(/\{\d+=?\}/g, '').match(/#/g) || []).length, idx = [...v.matchAll(/\{(\d+)=?\}/g)].map(m => +m[1]);
  if (idx.length && seq) errors.push(`mieszane # i {n}: „${k.slice(0, 60)}”`);
  else if (idx.length ? new Set(idx).size !== n || idx.some(i => i >= n) : seq !== n) errors.push(`liczby: klucz ma ${n}, tłumaczenie ${idx.length || seq}: „${k.slice(0, 60)}”`);
  const own = v.replace(/\{\d+=?\}/g, '').match(NUM); NUM.lastIndex = 0;
  if (own) errors.push(`własna liczba w tłumaczeniu (${own[0]}): „${k.slice(0, 60)}”`);
}
console.log(`słownik PL: ${Object.keys(PL).length} haseł`);
if (!/const KEY = 'hoebm-lang'/.test(html)) errors.push('przełącznik języka: brak klucza hoebm-lang');
if (!/const FIXED = window\.parent !== window \|\| location\.hash\.startsWith\('#s='\)/.test(html)) errors.push('ramka studia i slajdy muszą zostać po angielsku (FIXED)');
console.log('errors', JSON.stringify(errors));
process.exit(errors.length ? 1 : 0);
