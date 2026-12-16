# Tnie jedno nagranie samouczka (kroki rozdzielone <break time="1.2s" />) na pliki kroków assets/tours/<id>/<n>.<lang>.mp3.
# Szuka N-1 najdłuższych cisz (ffmpeg silencedetect) i tnie w ich środku. Jedno nagranie na język = spójna intonacja.
# Użycie: python3 -I tools/tours_tnij.py <nagranie.mp3> data/tours/<id>.json <en|pl>
import array, json, math, os, re, subprocess, sys
FF = os.path.expanduser('~/.local/bin/ffmpeg')
src, tj, L = sys.argv[1:4]
T = json.load(open(tj)); n = len(T['kroki']); out = os.path.join(os.path.dirname(__file__), '..', 'assets/tours', T['id'])
TRIM_EN = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,areverse'   # koniec łagodniej: ciche „s”, „t”, „r” zostają
def poziomy(f):   # głośność co 20 ms (dBFS)
  x = array.array('h', subprocess.run([FF, '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout)
  return [10 * math.log10(sum(v * v for v in x[i:i + 320]) / 320 / 32768 ** 2 + 1e-10) for i in range(0, len(x) - 319, 320)]
def srodek_ciszy(P, a, b):   # środek najdłuższej ciszy między a i b (s); None = brak. Whisper kończy słowo za wcześnie, a wtedy cięcie ucina jego końcówkę
  best, od = (0, None), None
  for i in range(int(a * 50), min(int(b * 50) + 1, len(P)) + 1):
    if i <= b * 50 and i < len(P) and P[i] < -48: od = i if od is None else od
    elif od is not None: best, od = max(best, (i - od, (i + od) / 100)), None
  return best[1] if best[0] >= 3 else None
def tnij_wg_slow(sl):
  # v4 pomija <break>: granice kroków z czasów słów (Whisper, <nagranie>.slowa.json) dopasowanych do tekstu TTS
  import difflib
  norm = lambda w: re.sub(r'[^a-z0-9ąćęłńóśźż]', '', w.lower())
  W = [x for x in json.load(open(sl)) if norm(x['w'])]; ww = [norm(x['w']) for x in W]
  tts = subprocess.run([sys.executable, '-I', os.path.join(os.path.dirname(__file__), 'tours_tts.py'), tj, L], capture_output=True, text=True, check=True).stdout
  def sklej(ws):   # „L T 1” w tekście TTS, „LT1” u Whispera: sklej ciągi pojedynczych znaków
    out, prev1 = [], False
    for w in ws:
      if len(w) == 1 and prev1: out[-1] += w
      else: out.append(w)
      prev1 = len(w) == 1
    return out
  kroki = [sklej([norm(w) for w in k.replace("-", " ").split() if norm(w)]) for k in tts.split('<break time="1.2s" />')]
  tt = [w for k in kroki for w in k]; start = [sum(len(k) for k in kroki[:i]) for i in range(len(kroki))]
  m = {}
  for a, b, n_ in difflib.SequenceMatcher(None, tt, ww, autojunk=False).get_matching_blocks():
    for j in range(n_): m[a + j] = b + j
  cuts, P = [], poziomy(src)
  for i in range(1, len(kroki)):
    t = start[i]
    while t not in m and t < len(tt): t += 1
    if t not in m: sys.exit(f'nie znalazłem początku kroku {i + 1}')
    b = m[t] - (t - start[i]); b = max(b, 1)
    p, q = W[b - 1], W[b]; cuts.append(srodek_ciszy(P, (p['s'] + p['e']) / 2, (q['s'] + q['e']) / 2) or (p['e'] + q['s']) / 2)
    print(f'krok {i + 1}: od „{W[b]["w"]}” {W[b]["s"]:.2f} s (przerwa {W[b]["s"] - W[b - 1]["e"]:.2f} s)')
  return cuts

log = subprocess.run([FF, '-hide_banner', '-i', src, '-af', 'silencedetect=noise=-40dB:d=0.5', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', log); dur = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
sl = src.rsplit('.', 1)[0] + '.slowa.json'
if os.path.exists(sl): cuts = tnij_wg_slow(sl)
else:
  gaps = [(e - s, s, e) for s, e in zip(st, en) if s > 0.3 and e < dur - 0.3]
  if len(gaps) < n - 1: sys.exit(f'za mało cisz: {len(gaps)} < {n - 1} (dla v4 zrób najpierw <nagranie>.slowa.json skryptem slowa.py)')
  cuts = sorted((s + e) / 2 for _, s, e in sorted(gaps, reverse=True)[:n - 1])
  print('cisze (s):', ', '.join(f'{g[0]:.2f}' for g in sorted(gaps, reverse=True)[:n]))
os.makedirs(out, exist_ok=True)
bounds = [0] + cuts + [dur]
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
if L == 'pl':   # multilingual_v2 nagrywa głośniej niż v4 (EN): cały temat do głośności EN (-23,6 LUFS) i bez krótkich trzasków w ciszy na końcu; 0,25 s zapasu, żeby nie ucinać cichych końcówek („-ch”, „-ść”)
  lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run([FF, '-hide_banner', '-i', src, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
  TRIM = TRIM.replace('start_periods=1:', 'start_periods=1:start_silence=0.05:', 1).replace('areverse,silenceremove=start_periods=1:', 'areverse,silenceremove=start_periods=1:start_duration=0.08:start_silence=0.25:') + f',volume={-23.6 - lufs:.2f}dB'
for i in range(n):
  a, b = bounds[i], bounds[i + 1]
  f = os.path.join(out, f'{i + 1}.{L}.mp3')
  subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src,
                  '-af', TRIM_EN if L == 'en' else TRIM,
                  '-ac', '1', '-b:a', '96k', f], check=True)
  print(f'{i + 1}.{L}.mp3  {b - a:5.1f} s')
