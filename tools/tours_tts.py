# Tekst do nagrania samouczka: kroki rozdzielone <break time="1.2s" />, zapis fonetyczny skrótów i jednostek.
# Użycie: python3 -I tools/tours_tts.py data/tours/<id>.json <en|pl>  → wypisuje tekst dla ElevenLabs (multilingual_v2)
import json, os, sys
T = json.load(open(sys.argv[1])); L = sys.argv[2]
MOWA = {
  'en': [('VO₂max', 'V O 2 max'), ('TTE - time', 'T T E, time'), ('OBLA', 'O B L A'), (' g of', ' grams of'), (' km', ' kilometers'), (' - ', ', '), ('Bergström', 'Bergstrom'), ('CO₂', 'C O 2'), ('SpO₂', 'S P O 2'), ('SGLT1', 'S G L T 1'), ('GLUT5', 'GLUT 5'), ('LT1', 'L T 1'),
         (' mmol per liter', ' millimoles per liter'), (' g per', ' grams per'), ('per 1000 m', 'per thousand meters'), (' m ', ' meters '), (' m,', ' meters,'), ('Fatmax', 'Fat max'),
         ('VO₂', 'V O 2'), ('O₂', 'O 2'), ('ATP', 'A T P'), ('VT1', 'V T 1'), ('IOC', 'I O C'), ('FTP', 'F T P'), (' kcal', ' kilocalories')],
  'pl': [('VO₂max', 'wi oł tu maks'), ('TTE – to', 'Te te e, to'), (' (en. time to exhaustion)', ''), ('OBLA', 'oł bi el ej'), (' g węglowodanów', ' gramów węglowodanów'),
         ('32 km', '32 kilometrach'), ('Przy 75%', 'Przy 75 procentach'), ('%', ' procent'), (' – ', ', '), ('Bergström', 'Bergstrem'), ('1,8 raza', 'jeden przecinek osiem raza'),
         ('FTP', 'ef ti pi'), ('19 tematów', 'dziewiętnaście tematów')],
}
# PL: pełny tekst do czytania (skróty i liczby słownie, z odmianą) w tools/tours_mowa_pl.json; po zmianie tekstu pl w data/tours popraw też tam
PL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tours_mowa_pl.json')))
PELNY = PL.get(T['id']) if L == 'pl' else None   # bez wpisu: tekst z data/tours i zamiany z MOWA
if PELNY and len(PELNY) != len(T['kroki']): sys.exit(f"{T['id']}: inna liczba kroków w tours_mowa_pl.json")
out = []
for i, k in enumerate(T['kroki']):
  t = PELNY[i] if PELNY else k['tekst'][L]
  for a, b in [] if PELNY else MOWA[L]: t = t.replace(a, b)
  out.append(t.strip())
print('\n<break time="1.2s" />\n'.join(out))
