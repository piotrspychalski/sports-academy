// Sports Academy — (c) 2026 Piotr Spychalski, MD, PhD · MIT License (code)
// Użycie: node build.js   (bez zależności)
// Wyniki:
//  dist/index.html            — Akademia publiczna = szkic wzorcowy (reference/energy-map.html); tylko dist/ publikuje pages.yml
//  studio/index.html          — studio nagrań (lokalnie; katalog w .gitignore): src/studio.html + src/core/* + src/studio/*
//  studio/sketch/…            — odtwarzacz sekwencji slajdów i kopia szkicu dla ramki studia (tools/sketch-slides.js)
//  dist/studio/…              — to samo studio online, strony studia ZASZYFROWANE hasłem z sekretu STUDIO_PASSWORD
//                               (tools/zamek.js); adres jest jawny, tajne jest tylko hasło. Bez hasła studio online nie powstaje.
const fs = require('fs'), path = require('path');
const R = __dirname;
const rd = d => fs.readdirSync(path.join(R, d)).filter(f => f.endsWith('.js')).sort()
  .map(f => `// ── ${d}/${f}\n` + fs.readFileSync(path.join(R, d, f), 'utf8')).join('\n');
const read = f => fs.readFileSync(path.join(R, f), 'utf8');
const b64 = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
// Podmiana, która musi trafić: brak dopasowania = błąd budowy (zmiana szablonu nie przejdzie po cichu)
const must = (s, from, to, what) => { if (!(typeof from === 'string' ? s.includes(from) : from.test(s))) { console.error(`build: brak „${what}”`); process.exit(1); } return s.replace(from, to); };

const version = require('./package.json').version;
const logo = b64('assets/logo.svg'), favicon = b64('assets/favicon.svg');   // favicon: sam sygnet, kwadrat
const slides = require('./tools/sketch-slides.js');
const seqs = slides.compile(R);
if (seqs.errors.length) { console.error('Slajdy szkicu — błędy:\n- ' + seqs.errors.join('\n- ')); process.exit(1); }
const nav = read('src/studio-nav.js');   // pasek widoków prywatnych (tylko studio)

// 1. Akademia publiczna: szkic + tytuł strony, favicon, logo na stronę główną
let pub = read('reference/energy-map.html');
pub = pub.replace(/<link rel="icon"[^>]*>\n?/g, '');   // własna ikona szkicu = ściśnięty logotyp
pub = must(pub, '<a class="brand" href="../" aria-label="Sports Academy home"', '<a class="brand" href="https://houseofebm.com/" aria-label="House of EBM home"', 'logo szkicu (href="../")');   // logo prowadzi na stronę główną House of EBM
const URL_PUB = 'https://houseofebm.com/sports-academy/';
const OPIS = 'Interactive schematic figure on endurance-sport physiology: fuel, glycogen, thresholds, altitude and heat. The main numbers are tied to cited sources, and illustrative values are marked. By Piotr Spychalski, MD, PhD (House of EBM).';
pub = must(pub, /<title>[^<]*<\/title>/, () => `<title>Sports Academy · House of EBM</title>
<meta name="description" content="${OPIS}">
<link rel="canonical" href="${URL_PUB}">
<link rel="alternate" hreflang="en" href="${URL_PUB}">
<link rel="alternate" hreflang="pl" href="${URL_PUB}?lang=pl">
<link rel="alternate" hreflang="x-default" href="${URL_PUB}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="House of EBM">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${URL_PUB}">
<meta property="og:title" content="Sports Academy · House of EBM">
<meta property="og:description" content="${OPIS}">
<link rel="icon" type="image/svg+xml" href="${favicon}">`, '<title> szkicu');
// Jeden <h1> dla czytników ekranu i wyszukiwarek (wizualnie nagłówek to logo)
pub = must(pub, '<header class="top">', '<h1 style="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0">Sports Academy: interactive figure on endurance-sport physiology</h1>\n<header class="top">', '<header class="top">');
// Stopka: dokumenty prawne serwisu houseofebm.com w języku strony (EN albo PL; widoczną parę wybiera <html lang>)
pub = must(pub, '</footer>', '<span class="xlink"><a href="https://piotrspychalski.pl/">Piotr Spychalski, MD, PhD</a> · <a href="https://houseofebm.com/">House of EBM</a> · <span class="l-en" translate="no"><a href="https://houseofebm.com/privacy/">Privacy policy</a> · <a href="https://houseofebm.com/terms/">Terms</a></span><span class="l-pl" translate="no"><a href="https://houseofebm.com/prywatnosc/" hreflang="pl">Polityka prywatności</a> · <a href="https://houseofebm.com/regulamin/" hreflang="pl">Regulamin</a></span></span></footer>', '</footer> szkicu');
// Na telefonie stopka jest ukryta, więc te same dokumenty są też na dole okna Źródeł
pub = must(pub, '</p></dialog>', '</p><p class="xlink"><span class="l-en" translate="no"><a href="https://houseofebm.com/privacy/">Privacy policy</a> · <a href="https://houseofebm.com/terms/">Terms</a></span><span class="l-pl" translate="no"><a href="https://houseofebm.com/prywatnosc/" hreflang="pl">Polityka prywatności</a> · <a href="https://houseofebm.com/regulamin/" hreflang="pl">Regulamin</a></span></p></dialog>', 'okno Źródeł: dokumenty');
pub = must(pub, '</style>', 'html[lang="pl"] .l-en, html:not([lang="pl"]) .l-pl { display: none; }\n</style>', '</style> dla stopki');
// Wspólny pasek stron House of EBM z przełącznikiem PL/EN (kursy/src/publiczne/pasek.js, ten sam serwer: houseofebm.com)
pub = must(pub, '<body>', '<body>\n<script src="/pasek.js" data-strona="sa" data-tryb="aplikacja" data-naglowek="header.top" data-logo=".brand"></script>', '<body> szkicu');
// Licznik odwiedzin: ten sam GoatCounter co houseofebm.com, skrypt z tej samej domeny (kursy/src/publiczne/gc.js); localhost się nie liczy
pub = must(pub, '</head>', '<script data-goatcounter="https://houseofebm.goatcounter.com/count" async src="/gc.js"></script>\n</head>', '</head> dla licznika');
fs.mkdirSync(path.join(R, 'dist'), { recursive: true });
// Samouczki z narracją: dane w stronie + nagrania w dist/tours/ (tools/tours.js)
const tours = require('./tools/tours.js').emit(R, pub, must); pub = tours.pub;
fs.writeFileSync(path.join(R, 'dist/index.html'), pub);

// 2. Studio nagrań
let studio = read('src/studio.html');
studio = must(studio, '/*CORE*/', () => rd('src/core'), '/*CORE*/');
studio = must(studio, '/*STUDIO*/', () => rd('src/studio'), '/*STUDIO*/');
studio = must(studio, '%SEQS%', () => JSON.stringify(seqs.seqs), '%SEQS%');
studio = must(studio, '%VERSION%', () => version, '%VERSION%');
studio = must(studio, '%LOGO%', () => logo, '%LOGO%');
studio = must(studio, '%FAVICON%', () => favicon, '%FAVICON%');
studio = must(studio, '</body>', () => `<script>\n${nav}</script>\n</body>`, '</body>');
fs.mkdirSync(path.join(R, 'studio'), { recursive: true });
fs.writeFileSync(path.join(R, 'studio/index.html'), studio);
slides.build(R, nav, favicon);   // studio/sketch/index.html (odtwarzacz) + studio/sketch/energy-map.html (ramka studia)

// 3. Studio online, zaszyfrowane
const PASS = process.env.STUDIO_PASSWORD;
if (PASS) {
  if (PASS.length < 12) { console.error('STUDIO_PASSWORD: min. 12 znaków'); process.exit(1); }
  const { lock } = require('./tools/zamek.js');
  for (const [src, dst, title] of [['studio/index.html', 'dist/studio/index.html', 'Studio nagrań'], ['studio/sketch/index.html', 'dist/studio/sketch/index.html', 'Slajdy'], ['studio/sketch/energy-map.html', 'dist/studio/sketch/energy-map.html']]) {
    fs.mkdirSync(path.dirname(path.join(R, dst)), { recursive: true });
    const h = read(src);
    fs.writeFileSync(path.join(R, dst), title ? lock(h, PASS, title, favicon) : h);   // kopia szkicu: publiczna treść, jawna
  }
}
console.log(`dist/index.html (Akademia) ${Math.round(pub.length / 1024)} KB · studio/index.html ${Math.round(studio.length / 1024)} KB · sekwencji slajdów: ${seqs.seqs.length} · samouczków: ${tours.count} (nagrań ${tours.audio})${PASS ? ' · studio online: dist/studio/ (zaszyfrowane)' : ''}`);
