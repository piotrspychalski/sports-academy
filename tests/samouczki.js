// Samouczki z narracją: pliki data/tours poprawne (temat, kroki, teksty EN/PL, elementy do podświetlenia), dane w stronie, nagrania w dist.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const c = require('../tools/tours.js').compile(R), E = [...c.errors];
const html = fs.readFileSync(path.join(R, 'dist/index.html'), 'utf8');
if (!html.includes('const TOURS = {"') && Object.keys(c.tours).length) E.push('dist/index.html: brak danych samouczków (uruchom node build.js)');
for (const f of c.audio) if (!fs.existsSync(path.join(R, 'dist', f.replace(/^assets\//, '')))) E.push(`brak w dist: ${f}`);
// Nagrania w danym języku: wszystkie kroki albo żaden (inaczej w połowie samouczka zmienia się język głosu)
for (const [id, T] of Object.entries(c.tours)) for (const l of ['en', 'pl']) { const n = ((T.audio || {})[l] || []).filter(Boolean).length; if (n && n !== T.kroki.length) E.push(`${id}: nagrania ${l} tylko dla ${n} z ${T.kroki.length} kroków`); }
if (Object.values(c.tours).filter(T => T.start).length !== 1) E.push('ma być dokładnie jeden samouczek ogólny (start: true)');
for (const id of ['tourBtn', 'startBtn', 'tourBar', 'tourSpot', 'tourCap']) if (!html.includes(`id="${id}"`)) E.push(`brak #${id} w stronie`);
console.log(`samouczków: ${Object.keys(c.tours).length}, nagrań: ${c.audio.length}`);
if (E.length) { console.error('errors', E); process.exit(1); }
