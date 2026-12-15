# Tekst do nagrania samouczka: kroki rozdzielone <break time="1.2s" />, zapis fonetyczny skrótów i jednostek.
# Użycie: python3 -I tools/tours_tts.py data/tours/<id>.json <en|pl>  → wypisuje tekst dla ElevenLabs (multilingual_v2)
import json, re, sys
T = json.load(open(sys.argv[1])); L = sys.argv[2]
MOWA = {
  'en': [('VO₂max', 'V O 2 max'), ('TTE - time', 'T T E, time'), ('OBLA', 'O B L A'), (' g of', ' grams of'), (' km', ' kilometers'), (' - ', ', '), ('Bergström', 'Bergstrom'), ('CO₂', 'C O 2'), ('SpO₂', 'S P O 2'), ('SGLT1', 'S G L T 1'), ('GLUT5', 'GLUT 5'), ('LT1', 'L T 1'),
         (' mmol per liter', ' millimoles per liter'), (' g per', ' grams per'), ('per 1000 m', 'per thousand meters'), (' m ', ' meters '), (' m,', ' meters,'), ('Fatmax', 'Fat max'),
         ('VO₂', 'V O 2'), ('O₂', 'O 2'), ('ATP', 'A T P'), ('VT1', 'V T 1'), ('IOC', 'I O C'), ('FTP', 'F T P'), (' kcal', ' kilocalories')],
  'pl': [('VO₂max', 'fał o dwa maks'), ('TTE – to', 'Te te e, to'), (' (en. time to exhaustion)', ''), ('OBLA', 'o be el a'), (' g węglowodanów', ' gramów węglowodanów'),
         ('32 km', '32 kilometrach'), ('Przy 75%', 'Przy 75 procentach'), ('%', ' procent'), (' – ', ', '), ('Bergström', 'Bergstrem'), ('1,8 raza', 'jeden przecinek osiem raza'),
         ('FTP', 'ef te pe'), ('19 tematów', 'dziewiętnaście tematów')],
}
out = []
for k in T['kroki']:
  t = k['tekst'][L]
  for a, b in MOWA[L]: t = t.replace(a, b)
  out.append(t.strip())
print('\n<break time="1.2s" />\n'.join(out))
