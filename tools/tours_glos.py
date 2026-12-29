# Kontrola odmiany głosu. ElevenLabs (v4, klon „Piotr PL”) daje zawsze dwie: jasną i ciemną (niższą). Numer g1/g2 nic nie mówi.
# Decyzja Piotra z 16.12.2026: wszystkie samouczki w odmianie jasnej. Mierzymy barwę: pasmo 2–3 kHz względem 0,2–1 kHz.
# To nie jest miara akcentu ani wymowy. Pełniejsza wersja: skill narracja-filmu-en, scripts/sprawdz_glos.py.
# Użycie: python3 -I tools/tours_glos.py <g1.mp3> <g2.mp3>   → którą wersję wziąć
#         python3 -I tools/tours_glos.py                    → sprawdza assets/tours (kod 1, gdy temat ma ciemną wersję)
import glob, os, re, shutil, subprocess, sys
FF = shutil.which('ffmpeg') or os.path.expanduser('~/.local/bin/ffmpeg')
PROG = -26.3  # ocenione dobre: od -25,2 dB w górę; ocenione złe: od -26,8 dB w dół
# 29.12.2026: z -26,0 na -26,3. Temat 4.5 ma -26,04, a pochodzi z nagrania ocenionego jako jasne (sprawdz_glos.py: -19,6 dB, 125 Hz; sam fragment 128 Hz, jego ciemna wersja 108 Hz)
def pasmo(pliki, a, b):
  we = [x for p in pliki for x in ('-i', p)]
  f = f'{"".join(f"[{i}:a]" for i in range(len(pliki)))}concat=n={len(pliki)}:v=0:a=1,' + f'highpass=f={a},' * 3 + f'lowpass=f={b},' * 3 + 'volumedetect'
  log = subprocess.run([FF, '-hide_banner', *we, '-filter_complex', f, '-f', 'null', '-'], capture_output=True, text=True).stderr
  return float(re.search(r'mean_volume: ([-\d.]+)', log)[1])
def jasnosc(pliki): return pasmo(pliki, 2000, 3000) - pasmo(pliki, 200, 1000)
if __name__ == '__main__':
  if not os.path.exists(FF): print('brak ffmpeg: pomijam kontrolę głosu'); sys.exit(0)
  if len(sys.argv) == 3:
    j = [jasnosc([p]) for p in sys.argv[1:]]; k = j.index(max(j))
    print(f'{j[0]:.1f} {j[1]:.1f} dB → {sys.argv[1 + k]}')
    if max(j) < PROG or min(j) > PROG: print('UWAGA: obie wersje po tej samej stronie progu, posłuchaj obu'); sys.exit(2)
    sys.exit(0)
  zle = []
  for d in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets/tours/*/'))):
    p = sorted(glob.glob(d + '*.en.mp3'))
    if not p: continue
    t = os.path.basename(os.path.dirname(d)); j = jasnosc(p); print(f'{t:20} {j:6.1f} dB {"ok" if j >= PROG else "CIEMNA WERSJA"}')
    if j < PROG: zle.append(t)
  if zle: print('do podmiany na drugą wersję:', ', '.join(zle)); sys.exit(1)
