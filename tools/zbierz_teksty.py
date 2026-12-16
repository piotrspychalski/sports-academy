#!/usr/bin/env python3
"""Zbiera wszystkie teksty Akademii, które nie mają jeszcze tłumaczenia PL (klucze słownika z # w miejscu liczb).

Otwiera dist/index.html?lang=pl w Chrome (Playwright), przechodzi przez wszystkie tematy, narządy, ustawienia
suwaków i przełączników, okno źródeł i szybkie suwaki, i zapisuje window.__plMissing do pliku JSON
(gotowy szablon dla tools/slownik_dopisz.js: { "klucz EN": "" }).

Użycie (najpierw node build.js):
  PLAYWRIGHT_PY=/Users/piotrek/Claude/lab-tools/surgitome/.venv/bin/python
  $PLAYWRIGHT_PY tools/zbierz_teksty.py [wynik.json]      # domyślnie brakujace-pl.json; kod wyjścia 1, gdy coś brakuje
"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'brakujace-pl.json')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

DRIVE = r"""async () => {
  const $ = id => document.getElementById(id), tick = () => Promise.resolve();
  const set = async (id, v, ev = 'input') => { const e = $(id); e.value = v; e.dispatchEvent(new Event(ev, { bubbles: true })); await tick(); };
  const seg = async (id, v) => { $(id).querySelector(`[data-v="${v}"]`).click(); await tick(); };
  const go = async (g, t) => { document.querySelector(`#topics [data-group="${g}"]`).click(); await tick(); document.querySelector(`#topics [data-topic="${t}"]`).click(); await tick(); };
  const groups = [...document.querySelectorAll('#topics .grp')].map(b => b.dataset.group);
  const organs = [...document.querySelectorAll('#map .organ')].map(g => g.dataset.organ).filter((x, i, a) => a.indexOf(x) === i);
  for (const g of groups) {
    document.querySelector(`#topics [data-group="${g}"]`).click(); await tick();
    const topics = [...document.querySelectorAll('#topics .chip')].map(b => b.dataset.topic);
    for (const t of topics) {
      await go(g, t);
      document.querySelectorAll('#tMore details').forEach(d => d.open = true);
      for (const p of [5, 10, 40, 75, 95, 130, 150]) for (const tm of [0, 300]) { await set('time', tm); await set('int', p); }
      await set('int', 65); await set('time', 0);
      for (const alt of [2500, 5000]) for (const d of [0, 3, 21]) for (const a of ['0', '1']) {
        await set('alt', alt); await set('days', d, 'change'); await seg('acz', a);
        for (const p of [5, 30, 50, 65, 85, 98, 125]) await set('int', p);
      }
      await set('int', 65); await set('alt', 0); await set('days', 0, 'change'); await seg('acz', '0');
      for (const o of organs) { document.querySelector(`#map .organ[data-organ="${o}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); await tick(); }
      await go(g, t);
    }
  }
  for (const o of organs) {
    document.querySelector(`#map .organ[data-organ="${o}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); await tick();
    for (const alt of [0, 3000, 4500]) for (const d of [0, 10]) for (const a of ['0', '1']) { await set('alt', alt); await set('days', d, 'change'); await seg('acz', a); }
    await set('alt', 0); await set('days', 0, 'change'); await seg('acz', '0');
    for (const gph of [0, 120]) for (const c of ['glc', 'mal', 'suc', 'gf']) for (const s of ['low', 'normal', 'loaded']) for (const p of [40, 95]) for (const tm of [0, 300]) {
      await set('gph', gph); await seg('comp', c); await seg('status', s); await set('int', p); await set('time', tm);
    }
    await set('gph', 60); await seg('comp', 'gf'); await seg('status', 'normal'); await set('int', 65); await set('time', 0);
    for (const ftp of ['', '250']) { await set('ftp', ftp, 'change'); await set('alt', 3000); await set('alt', 0); }
  }
  for (const g of document.querySelectorAll('#map g.quick')) { g.dispatchEvent(new MouseEvent('click', { bubbles: true })); await tick(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); await tick(); }
  $('srcOpen').click(); await tick(); $('srcClose').click();
  return [...window.__plMissing].sort();
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=CHROME)
    miss = set()
    for vw in ({'width': 1440, 'height': 900}, {'width': 390, 'height': 844}):
        pg = b.new_page(viewport=vw)
        pg.on('pageerror', lambda e: print('BŁĄD STRONY:', e))
        pg.goto((R / 'dist/index.html').as_uri() + '?lang=pl')
        pg.wait_for_timeout(300)
        miss |= set(pg.evaluate(DRIVE))
        pg.close()
    b.close()

OUT.write_text(json.dumps({k: '' for k in sorted(miss)}, ensure_ascii=False, indent=1) + '\n')
print(f'brak tłumaczenia: {len(miss)} → {OUT}')
sys.exit(1 if miss else 0)
