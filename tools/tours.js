// Sports Academy — samouczki z narracją (przycisk głośnika przy temacie).
// data/tours/<id>.json: { id, topic, organ?, base?, tween?, kroki: [{ set?, focus?, tekst: { en, pl }, s? }] }
//   set    — zmiany stanu szkicu narastająco, te same pola co slajdy (tools/sketch-slides.js)
//   focus  — selektor CSS w szkicu albo lista (wspólny prostokąt); null = bez ramki
//   tekst  — narracja kroku (na stronie także napis); napis — krótki podpis do rolek (≤ ~90 znaków, {#selektor} = wartość na żywo)
//   s, tween, tempo — długość kroku bez nagrania, przejście suwaków (ms), zwolnienie zegara przy nagrywaniu rolek; nagrania: assets/tours/<id>/<n>.<en|pl>.mp3 (n od 1)
//   start  — true = samouczek ogólny strony (przycisk #startBtn na mapie, nie przy temacie); topic to wtedy tylko stan szkicu na początku
// Marketing bierze z tych samych kroków fragmenty do rolek (HoEBMSketch.tour.show, ?tour=<id>&step=<n>).
// Użycie: node tools/tours.js   — sprawdza samouczki i nagrania
const fs = require('fs'), path = require('path');
const LANGS = ['en', 'pl'];
// Języki głosu na stronie. Polski wyłączony decyzją Piotra z 16.12.2026: wersja PL ma polskie napisy i angielski głos.
// Polskie nagrania zostają w assets/tours, ale nie trafiają do dist. Żeby je włączyć: ['en', 'pl'].
const GLOS = ['en'];
const SET_KEYS = new Set(['topic', 'organ', 'intensity', 'time', 'gph', 'comp', 'glycogen', 'altitude', 'days', 'acetazolamide', 'vo2max', 'mass', 'ftp', 'open', 'zoom', 'play', 'pane', 'sources']);

function load(R) {
  const d = path.join(R, 'data/tours');
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => f.endsWith('.json')).sort().map(f => ({ ...JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')), _file: f }));
}

function compile(R) {
  const html = fs.readFileSync(path.join(R, 'reference/energy-map.html'), 'utf8');
  const nums = new Set([...html.matchAll(/\['(\w+)', '[^']+', \[([^\]]+)\]\]/g)].flatMap((m, gi) => m[2].match(/'(\w+)'/g).map((_, ti) => `${gi + 1}.${ti + 1}`)));
  const ids = new Set([...html.matchAll(/\bid="([\w-]+)"/g)].map(m => m[1]));
  const E = [], tours = {}, nagrania = {}, audio = [], topics = new Set();
  for (const T of load(R)) {
    const at = `samouczek ${T._file}`, id = T._file.replace(/\.json$/, '');
    if (T.id !== id) E.push(`${at}: id musi zgadzać się z nazwą pliku`);
    if (!nums.has(String(T.topic))) E.push(`${at}: nieznany temat "${T.topic}"`);
    const tk = T.start ? 'start' : String(T.topic);
    if (topics.has(tk)) E.push(`${at}: drugi samouczek ${T.start ? 'ogólny' : 'dla tematu ' + T.topic}`); topics.add(tk);
    if (!Array.isArray(T.kroki) || !T.kroki.length) { E.push(`${at}: brak kroków`); continue; }
    const A = {};
    T.kroki.forEach((k, i) => {
      const kat = `${at}, krok ${i + 1}`;
      for (const key of Object.keys(k.set || {})) if (!SET_KEYS.has(key)) E.push(`${kat}: nieznane pole set.${key}`);
      for (const key of Object.keys(k)) if (!['set', 'focus', 'tekst', 'napis', 's', 'tween', 'tempo'].includes(key)) E.push(`${kat}: nieznane pole ${key}`);
      for (const l of LANGS) if (k.napis && k.napis[l] && k.napis[l].replace(/\{#[\w-]+\}/g, '00').length > 110) E.push(`${kat}: napis ${l} dłuższy niż 110 znaków (rolka 9:16)`);
      for (const sel of k.focus == null ? [] : [].concat(k.focus)) { const m = sel.match(/^#([\w-]+)/); if (m && !ids.has(m[1])) E.push(`${kat}: brak elementu ${sel} w szkicu`); }
      for (const l of LANGS) {
        if (!k.tekst || !k.tekst[l] || !k.tekst[l].trim()) E.push(`${kat}: brak tekstu ${l}`);
        const f = `assets/tours/${id}/${i + 1}.${l}.mp3`;
        if (fs.existsSync(path.join(R, f))) { (A[l] = A[l] || [])[i] = `tours/${id}/${i + 1}.${l}.mp3`; if (GLOS.includes(l)) audio.push(f); }
      }
    });
    const { _file, ...clean } = T;
    nagrania[id] = A;   // wszystkie pliki z repo, także wyłączonych języków
    tours[id] = { ...clean, audio: Object.fromEntries(GLOS.filter(l => A[l]).map(l => [l, A[l]])) };
  }
  return { tours, nagrania, audio, errors: E };
}

// Do dist: dane w stronie i kopie nagrań (dist/tours/<id>/<n>.<lang>.mp3)
function emit(R, pub, must) {
  const c = compile(R);
  if (c.errors.length) { console.error('Samouczki — błędy:\n- ' + c.errors.join('\n- ')); process.exit(1); }
  for (const f of c.audio) { const dst = path.join(R, 'dist', f.replace(/^assets\//, '')); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(path.join(R, f), dst); }
  return { pub: must(pub, 'const TOURS = {}; /*TOURS*/', () => `const TOURS = ${JSON.stringify(c.tours)};`, 'TOURS w szkicu'), count: Object.keys(c.tours).length, audio: c.audio.length };
}

module.exports = { compile, emit, load };
if (require.main === module) {
  const c = compile(path.join(__dirname, '..'));
  for (const [id, T] of Object.entries(c.tours)) console.log(`${id}: ${T.start ? 'ogólny' : 'temat ' + T.topic}, kroków ${T.kroki.length}, nagrań en ${(c.nagrania[id].en || []).filter(Boolean).length} / pl ${(c.nagrania[id].pl || []).filter(Boolean).length} (głos na stronie: ${GLOS.join(', ')})`);
  if (c.errors.length) { console.error('- ' + c.errors.join('\n- ')); process.exit(1); }
}
