# Changelog

## [0.19.0] — 2026-12-29 (trzy nowe tematy)

### Nowe tematy (z rozmowy ROLKI Z TWARZĄ, na polecenie Piotra z 29.12)
- 4.5 Ciepło, zimno i VO₂max: upał i zimno, mechanizm, trenażer, szacunek zegarka.
- 4.6 Jak organizm się chłodzi: promieniowanie, konwekcja, parowanie potu, wiatr i wentylator.
- 4.7 Krzywa dysocjacji hemoglobiny: część płaska i stroma, pracujący mięsień, wysokość.
- Każdy temat: wykres, źródła, wersja PL i EN, samouczek z nagraniem EN. Tematów jest teraz 22 (samouczek ogólny też to mówi).

### Zmieniona treść
- 5.2, samouczek krok 2 (Ivy 1988): trzykrotna różnica w pierwszych 2 godzinach to jedzenie wobec braku jedzenia; samo opóźnienie o 2 godziny spowalnia odbudowę o około 45%. Wcześniej zdanie sugerowało, że trzykrotny efekt daje samo opóźnienie. Nowe nagrania EN i PL.

### Testy
- budowa.js: test szyfrowania studia szuka dłuższych znaczników (`const ROLKA = {` itd.), których zaszyfrowany tekst nie może przypadkiem zawierać. Wcześniej samo słowo „ROLKA” raz dało fałszywy błąd w CI.
- tours_glos.py: próg jasności -26,3 dB (było -26,0), nadal między nagraniami ocenionymi jako dobre i złe; 4.5 ma -26,04 i jest z jasnej wersji.

## [0.18.4] — 2026-12-24 (poprawki po audycie treści)

### Model
- 2.3: pula glikogenu w pracujących włóknach dobrana tak, by bez jedzenia opróżniły się na końcu krzywej TTE (wcześniej ściana wypadała na krzywej, a przy umiarkowanym tempie pula spadała do minimum: 36 z 400 g). Na wykresie nowa linia „pracujące włókna”. Czasy TTE bez zmian poza ładowaniem glikogenu przy VO₂max 75.
- 4.1: spadek SpO₂ podczas wysiłku dopasowany do pomiarów (Wehrlin 2006, Lundby 2004): większy u wytrenowanych na 0–3500 m.
- Wysokość: od 4100 m VO₂max nie wraca w kolejnych dniach (Lundby 2006); wcześniej model oddawał ok. 10% straty.

### Zmieniona treść
- 1.5: kreatynina po kreatynie średnio o ok. 0,14 mg/dL (≈12 µmol/L); wcześniej 0,1.
- Źródła: wzrost SpO₂ w spoczynku w pierwszych dniach na wysokości pochodzi z modelu, nie z pomiaru.

## [0.18.2] — 2026-12-16 (treść razem z nowymi nagraniami)

### Zmieniona treść (przyjęta przez Piotra 16.12)
- 2.2: do około 60 g/h wystarcza sama glukoza (Jeukendrup 2014); wcześniej „wchłania się w całości”.
- 5.3: u wytrenowanych zawodników nie wykazano wyraźnej różnicy w spalaniu tłuszczu (Cano 2022), we wstępie i pod wykresem; wcześniej „różnica maleje”.
- 4.4: próg 2% dotyczy niedoboru wody, nie samej utraty potu.

### Samouczki
- Nowy tekst i nagranie: 2.2 krok 6, 4.4 krok 2, 5.2 krok 2 i 5.3 krok 3 (PL i EN) oraz 1.2 krok 3, 3.1 krok 4, 5.2 krok 4 i 5.4 krok 2 (PL).

## [0.18.1] — 2026-12-16 (poprawki po przeglądzie)

### Poprawione
- Samouczki: wejście z linku (`?tour=…&step=…`) gra po naciśnięciu ▶. Szybkie „Dalej” nie gubi kroków i nie uruchamia dwóch nagrań naraz. Pauza działa od razu po starcie i przy braku nagrania. Strzałki ←/→ zmieniają krok, nie temat.
- Nagrania samouczków, te same, wycięte ponownie: po polsku przywrócone końcówki słów (95 kroków), po angielsku usunięte resztki słów na początku i przywrócone końcówki (31 kroków).
- Samouczek ogólny po polsku: w krokach 5 i 10 nie jest już ucięta cicha końcówka zdania.
- Polski tekst: 12 miejsc, które pokazywały angielski (m.in. dymek przy intensywności na wysokości, „day 21” w temacie 4.1), błędy sensu (m.in. „9× tyle co” zamiast „9× więcej niż”, odcięcie dopływu krwi zamiast „zatrzymania krążenia”) i ujednolicone słownictwo.
- Wykresy i odczyty po polsku: same liczby mają przecinek dziesiętny („7,4” zamiast „7.4”).
- Temat 2.2: podpis enzymów przy maltodekstrynie i sacharozie mieści się w rysunku.
- Stopka: wersja angielska prowadzi do angielskiej polityki prywatności i regulaminu, polska do polskich (wcześniej obie do polskich).
- Mapa na telefonie: trzy wiersze przy górze (wysokość, VO₂max, SpO₂) nie zachodzą na siebie. Wykres 4.4: napis „≥2%: performance falls” mieści się w ramce.
- Slajdy t11, t15, t23, t31, t32, t42, t51, t53: ustawienia i etykiety zgadzają się z tym, co pokazuje szkic.
- `tools/zbierz_teksty.py` przechodzi w każdym temacie także wysokość, dni, acetazolamid i skrajne intensywności.

### Zmieniona treść (przyjęta przez Piotra 16.12)
- 1.5 kreatyna: w długim wysiłku wyniki są niejednoznaczne (Forbes 2023), wcześniej „bez efektu, może gorzej”.
- 2.3 „ściana”: 28% mężczyzn i 17% kobiet to odsetek wyraźnych zwolnień w końcówce maratonu (Smyth 2021), nie bezpośredni pomiar.
- 3.2 progi: RCP to szybsze tempo niż maksymalny stan równowagi mleczanowej (około 11 i 57 min, Pallarés 2026).
- 4.1: spadek SpO₂ zmierzono u osób wytrenowanych wytrzymałościowo, nie u „elity” (Wehrlin 2006).
- 4.3 acetazolamid: działanie przez nerki opisane jako klasyczne wyjaśnienie, nie jedyne. Dodane źródło do „około 3 punktów” SpO₂ (Fulco 2006).
- 4.4 dryf: objętość krwi w tych próbach nie spadła, więc jej ubytek nie jest jedyną przyczyną (Heaps 1994).
- 5.4: brak wyraźnego efektu u dobrze wytrenowanych dotyczy azotanów, nie wszystkich suplementów (Senefeld 2020). Na wykresie „Bufory (głównie wodorowęglany)” zamiast „Wodorowęglany”.
- Polityka prywatności i regulamin są też na dole okna „Źródła”, bo na telefonie stopka jest ukryta.
- Opis strony dla wyszukiwarek: główne liczby mają podane źródła, a wartości ilustracyjne są oznaczone (wcześniej „każda liczba”).

### Usunięte
- Studio: log tekstu płótna, znak wodny DRAFT i parametr `?preview`, których nic już nie używało. W szkicu nieużywane stałe i styl, w słowniku PL dwa martwe hasła.

### Zmienione
- `docs/TECHNICAL.md`: nagrania samouczków w obu językach, odmiana głosu, skalowanie ramki studia, pełna lista testów.

## [0.18.0] — 2026-12-16 (samouczki po polsku)

### Dodane
- Polska narracja w 19 samouczkach tematów (95 kroków). W wersji PL gra polski głos; wcześniej grał angielski z polskimi napisami.
- `tools/tours_mowa_pl.json`: polski tekst do czytania (liczby słownie, skróty angielskie wymawiane po angielsku). Po zmianie polskiego tekstu w `data/tours` trzeba poprawić go też tam i nagrać krok od nowa.
- Test: samouczek ma nagrania w danym języku dla wszystkich kroków albo dla żadnego.

## [0.17.0] — 2026-12-16 (samouczek ogólny)

### Dodane
- Samouczek „Jak działa ta strona” (12 kroków): po co jest Sports Academy i co można zmieniać (wysiłek, czas, węglowodany, glikogen, wysokość, zawodnik), tematy, narządy, źródła. Przycisk na mapie, na komputerze i telefonie. Głos po angielsku i po polsku.
- Po zamknięciu samouczka ogólnego wracają temat, narząd i ustawienia sprzed włączenia.

## [0.16.5] — 2026-12-16 (głos w sześciu samouczkach)

### Zmienione
- Samouczki 1.4, 1.5, 1.6, 2.3, 4.3 i 4.4: druga wersja nagrania. Wszystkie 19 samouczków mówi teraz tą samą odmianą głosu. Tekst bez zmian.

### Dodane
- `tools/tours_glos.py`: wybiera z dwóch wersji nagrania tę w ustalonej odmianie głosu i sprawdza wszystkie samouczki przed publikacją (krok w testach, gdy jest ffmpeg).

## [0.16.4] — 2026-12-15 (samouczki na telefonie)

### Poprawione
- Telefon: panel w samouczku wynika z celu kroku. Krok o suwaku albo odczytach nad mapą zamyka panel, który je zasłaniał; krok o wykresie otwiera panel tematu.
- Obrót telefonu i zmiana rozmiaru okna w trakcie samouczka: panel kroku wraca, ramka idzie za celem.
- Ramka nie wchodzi pod wspólny pasek House of EBM ani pod pasek samouczka, a omawiany element przewija się nad pasek samouczka.
- Wejście z linku `?tour=<id>&step=<n>`: ramka stoi na miejscu od razu, także gdy przeglądarka nie rysuje klatek (karta w tle, zrzuty do rolek).
- Temat 1.1, krok 2: ramka obejmuje cały odczyt intensywności razem z % FTP.

## [0.16.3] — 2026-12-15 (jeden pasek, licznik odwiedzin)

### Zmienione
- Nagłówek jest częścią wspólnego paska House of EBM: logo tylko raz, figura ma więcej miejsca. Na telefonie „Żywienie · zawodnik” i „Źródła” są w pasku.

### Dodane
- Licznik odwiedzin GoatCounter (bez cookies, ten sam co houseofebm.com), razem ze źródłem wejścia z innych stron House of EBM.

## [0.16.2] — 2026-12-15 (panele pod wspólnym paskiem, nowy adres SURGITOME)

### Poprawione
- Telefon: wspólny pasek zakrywał nagłówek i przycisk × w panelach „Temat”, „Narząd” i w ustawieniach; panele zaczynają się teraz pod paskiem.

### Zmienione
- Linki „By the same author” prowadzą do https://houseofebm.com/surgitome/ (stary adres przekierowuje).

## [0.16.1] — 2026-12-15 (objawy AMS i HAPE rozdzielone)

### Poprawione
- Temat 4.2 (EN i PL): trzeszczenia nad płucami i szybki oddech opisane jako objawy HAPE, nie ciężkiej AMS. Przy HAPE zalecenie natychmiastowego zejścia. Dodane źródło: wytyczne WMS 2019 (streszczenie w Am Fam Physician).

## [0.16.0] — 2026-12-15 (samouczki z narracją)

### Dodane
- Samouczek z narracją dla każdego z 19 tematów: przycisk z głośnikiem w nagłówku tematu, kroki ustawiają szkic, ramka podświetla wykres, odczyty albo sekcję „więcej”, pasek u dołu ma tekst kroku i przyciski ‹ ❚❚ › ×. Po zamknięciu wracają ustawienia widza; dotknięcie szkicu albo zmiana tematu przerywa samouczek.
- Nagrania EN klonem głosu autora (ElevenLabs, eleven_v4), 95 kroków. Wersja PL: ten sam głos EN z polskim tekstem na pasku. Informacja o klonie głosu w oknie Źródeł.
- `data/tours/*.json`, `tools/tours.js` (walidacja), `tools/tours_tts.py` (tekst do nagrania), `tools/tours_tnij.py` (cięcie na kroki po czasach słów), `tests/samouczki.js`.
- Dla rolek: `?tour=<id>&step=<n>`, `HoEBMSketch.tour`, `postMessage({hoebm:'tour'})` i krótkie `napis` w każdym kroku.

## [0.15.5] — 2026-12-15 (wspólny pasek House of EBM)

### Zmienione
- Nad nagłówkiem jest wspólny pasek stron House of EBM (`https://houseofebm.com/pasek.js`, wstawia go build.js); przełącznik PL/EN jest teraz w nim. Figura dalej mieści się w jednym ekranie (`--pasek-h`).

## [0.15.4] — 2026-12-15 (PL dla legendy 4.1 i plakietki wysokości)

### Poprawione
- Wersja PL: legenda wykresu 4.1 po zmianie dni lub z acetazolamidem była po angielsku („VO₂max on arrival”, „SpO₂, day …, acetazolamide”, „SpO₂ on arrival, no drug”, „VO₂max (% of sea level), day …”). Dodane tłumaczenia i wiersz „VO₂max −…%” nowej plakietki wysokości.

## [0.15.3] — 2026-12-14 (napisy nie nachodzą na siebie)

### Poprawione
- Plakietka wysokości na mapie w trzech wierszach (wysokość, spadek VO₂max, SpO₂). Jeden długi wiersz „5000 m · VO₂max −30%” wchodził na głowę sylwetki.
- Wykres 1.1: ostatnia kolumna tabeli pod osią („max” w wierszu % HRmax) nie jest już ucinana przy prawej krawędzi.
- Płuca (szczegół): podpis „CO₂” nad strzałką, jak „O₂”; wcześniej wchodził na „PaCO₂ (rest)”.
- Wykres acetazolamidu: podpis „drug: +… on day 0” przy 5000 m nie zjeżdża na liczby osi.

## [0.15.2] — 2026-12-14 (wersja PL: te same szerokości co EN)

### Zmienione
- Krótsze polskie etykiety, żeby układ nie skakał przy przełączaniu PL ↔ EN: pasek suwaków (Wysiłek, Start, Węglowodany, Dni, glikogen niski / średni / wysoki), nazwy grup i tematów (Paliwa, Krążenie, Wchłanianie, Miocyt i mitochondrium, Regeneracja i paliwo, Suplementy z dowodami, Trening i odnowa) oraz najdłuższe podpisy rycin i wykresów.
- Sprawdzone w przeglądarce: położenie i wysokość paska suwaków, tematów, mapy i paneli identyczne w PL i EN przy 1024, 1100, 1180, 1280, 1366, 1440, 1536, 1920 px i na telefonie.

## [0.15.1] — 2026-12-14 (wersja PL: identyfikatory i nowe zdania)

### Poprawione
- Wersja PL: numery PMID (i inne liczby bez przecinka tysięcy w EN) nie dostają spacji tysięcy („PMID 17848938”, nie „17 848 938”). Separator tylko tam, gdzie EN miał przecinek tysięcy. Test w `tests/jezyk.js`.

### Dodane
- PL dla 8 zdań z PR #3 (kreatyna i kreatynina we krwi, cystatyna C, KDIGO, działania niepożądane acetazolamidu, Baker 2010, czas pracy glikolizy); 3 hasła po zmienionych zdaniach usunięte (słownik 820 haseł).

## [0.15.0] — 2026-12-14 (wersja polska)

### Dodane
- Przełącznik PL / EN w nagłówku Akademii. Wybór zapamiętany pod kluczem `hoebm-lang` (ten sam co na houseofebm.com); bez wyboru — język przeglądarki; `?lang=pl` otwiera wersję polską (w `build.js` `hreflang="pl"`).
- Słownik `const PL` (815 haseł: tematy, panele narządów, odczyty, alerty, ryciny, wykresy, lista źródeł) w układzie SURGITOME: tłumaczone są gotowe teksty strony, kod mapy zostaje po angielsku. Liczby w kluczach to `#` i przechodzą do tłumaczenia same, w polskim zapisie, więc tłumaczenie nie zmienia żadnej wartości.
- `tools/slownik_dopisz.js` (z SURGITOME, kierunek EN → PL), `tools/zbierz_teksty.py` (Chrome: teksty bez tłumaczenia), test `tests/jezyk.js` (składnia słownika, liczba miejsc na liczby, brak własnych liczb w tłumaczeniu).

### Bez zmian
- Ramka studia i slajdy (`#s=`) zawsze po angielsku. Hasło marki „Sports made clear” i cytowania (autor, rok) bez tłumaczenia.
## [0.14.1] — 2026-12-14 (linki do House of EBM i autora)

### Zmienione
- Logo w nagłówku prowadzi na stronę główną https://houseofebm.com/.
- Stopka po prawej: „Piotr Spychalski, MD, PhD” (link do piotrspychalski.pl) i „House of EBM” (link do houseofebm.com) przed linkami do Polityki i Regulaminu.
- Stopka: link do SURGITOME bez podpisu „interactive 3D atlas of postoperative GI anatomy”.

## [0.14.0] — 2026-12-14 (paleta A Sports Academy)

### Zmienione
- Kolory całej Akademii (mapa, studio, pasek studia, slajdy, strona hasła) z palety A: granat `#1B1F30`, niebieski `#7FA7D9`, róż `#D9C0CF`, malina `#E0607E`. Tło `#F2F0F1` i róż bez zmian.
- Do tekstu i cienkich linii na jasnym tle ciemniejsze odcienie tych samych barw: niebieski `#2A568E` (6,6:1, zamiast `#1B5996`), malina `#B72446` (5,5:1, zamiast `#C2185B`); tekst główny `#1B1F30` (14,4:1, zamiast `#38305F`); przypisy `#63687E` (4,9:1, zamiast `#6E6585`).
- Duże wypełnienia krwi (serce, słupek VO₂, paski rzutu serca i mleczanu, pasy przepływu) w malinie `#E0607E` (3,0:1, próg dla grafiki).
- Logo w nagłówku: sygnet w strefach palety A z profilem trasy; favicon: sygnet w strefach na granatowym kaflu (jak awatar @house_of_ebm_sports).
- Liczby i treść rycin bez zmian.

## [0.13.1] — 2026-12-14 (audyt strony, NADZÓR)

### Dodane
- Strona publiczna: `description`, `canonical`, `hreflang` (en, x-default) i `og:*`; ukryty wizualnie `<h1>` dla czytników ekranu.
- Stopka: linki do Polityki prywatności i Regulaminu houseofebm.com (PL).

### Zmienione
- Komentarz o wydajności ATP glikolizy (2 / 3 ATP) bez znacznika „do potwierdzenia”: sprawdzone w pełnym tekście Rowland 2026.

## [0.13.0] — 2026-12-13 (przeniesienie pod houseofebm.com)

### Zmienione
- Adres: **https://houseofebm.com/sports-academy/** (wcześniej piotrspychalski.pl/sports-academy/). Akademię buduje i publikuje repo `kursy` (strona houseofebm.com); sekret `STUDIO_PASSWORD` przeniesiony tam.
- Własne GitHub Pages repo publikują tylko przekierowanie (`przekierowanie/`), z zachowaniem ścieżki, zapytania i kotwicy.
- Push na main wywołuje przebudowę houseofebm.com (`KURSY_DISPATCH_TOKEN`).
- Adres w README, licencji treści, `docs/TECHNICAL.md`, `package.json` i pasku studia.

## [0.12.0] — 2026-11-06 (sprzątanie po scaleniach)

### Usunięte
- Silnik rycin kanwy po FIG. 1: rejestr rycin (`tools/registry.js`, `data/figures`, `data/sources.json`), publiczny interfejs przeglądarki rycin (`src/app/*`, `src/shell.html`), układy phone / landscape / reelCam, zaczepy `STUDIO_HOOK.cam/after`, testy na pustych zbiorach (`rejestr`, `zakazane`, `kontrast`, `liczby_strefa`, `szerokosci.json`). Ostatni stan: tag `archiwum/silnik-kanwy`.

### Zmienione
- Studio budowane z małego szablonu `src/studio.html` + rdzenia kart rolki (`src/core`, 5 plików) + `src/studio/*` (`00-baza` zamiast całej aplikacji).
- `build.js` krótszy; każda podmiana w szablonie musi trafić (inaczej błąd budowy).
- Skrypt testów uruchamia każdy test raz i patrzy na kod wyjścia.
- CI: Node 22, jawny krok budowy, testy także na pull requestach (bez publikacji).
- `docs/TECHNICAL.md` napisany od nowa pod obecną architekturę.

### Naprawione
- Komunikat „Zmieniono kadr” nie pojawia się już przy zmianie rozmiaru okna (np. po pasku „udostępniasz tę kartę”).

## [0.11.0] — 2026-11-06 (po rewizji: bezpieczeństwo, studio, telefon, wydajność)

### Bezpieczeństwo
- Studio online zaszyfrowane hasłem (PBKDF2 + AES-GCM przy budowie, WebCrypto w przeglądarce; `tools/zamek.js`), pod jawnym adresem `/studio/`. Hasło: sekret repo `STUDIO_PASSWORD`. Dawna tajna ścieżka (`STUDIO_PATH`) trafiała do publicznego artefaktu GitHub Pages — artefakty skasowano, ścieżka nie jest już używana.
- Kopia szkicu dla studia z `noindex` i `no-referrer`.

### Studio nagrań
- Pomoc i pasek widoków chowają się przy przechwytywaniu (nie trafiają do kadru); strefa bezpieczna nie nagrywa się do pliku.
- Bez przechwyconej animacji nagranie nie startuje; zatrzymanie przechwytywania w trakcie zapisuje nagranie do tej chwili.
- Klawisze rolki działają także z kursorem w szkicu; w odliczaniu tylko Esc; przyciski panelu działają klawiaturą.
- Kadr „pełne 9:16” na niskim oknie przełącza się na strefę Reels; podgląd dostaje resztę szerokości (od 1024 px).
- Tytuł zamrożony na czas nagrania; z sekwencją slajdów domyślnie jej tytuł; nazwa pliku bez diakrytyków.

### Akademia
- Telefon: na 320–360 px nic nie wystaje (dok Topic/Organ znów widoczny), suwak w arkuszu Intake mieści się; wcięcia ekranu (safe-area) w doku, arkuszach i nagłówku; pola dotyku ≥ 40 px; „tap or Esc to close”.
- Wydajność: cząstki 30 kl./s z policzonymi raz punktami ścieżek — wątek główny w spoczynku ok. 23% zamiast ok. 96%.
- Szary tekst (źródła, stopka) #7a7090 → #6e6585 (kontrast 4,79:1, WCAG AA).

### Testy
- `akademia.js`: strona publiczna — kontrast kolorów tekstu, nazwy handlowe i dawki, okno źródeł i zastrzeżenie, brak śladów studia.
- `budowa.js`: studio online tylko zaszyfrowane; brak katalogów dawnej tajnej ścieżki.

## [0.10.0] — 2026-11-05 (Akademia = duża animacja; studio nagrywa animację)

### Zmienione
- Akademia publiczna to teraz szkic wzorcowy (energy map) — `dist/index.html` powstaje z `reference/energy-map.html` (tytuł strony, favicon, logo prowadzi na stronę główną). Dawna przeglądarka rycin nie jest już publikowana.
- Studio nagrań nagrywa animację Akademii: szkic w ramce obok podglądu rolki; autor steruje nim na żywo albo sekwencją slajdów (`data/slides`, wybór w panelu ROLKA, → następny slajd). Obraz ramki pobierany z karty (getDisplayMedia „ta karta”, w Chrome przycięty przez Region Capture). Kadr animacji: strefa Reels (zalecane) albo pełne 9:16; kółko kamery w prawym dolnym albo górnym rogu. Sceny bez zmian: tytuł (temat szkicu albo własny) → zdjęcie / wideo → twarz → animacja.
- Nawigacja widoków prywatnych: Akademia · Studio nagrań · Slajdy.

### Usunięte
- FIG. 1 „Where does your blood go on a hard effort?” (rycina kanwy, moduł i szkic referencyjny) — zastąpiona przez szkic.

### Testy
- `budowa`: Akademia = szkic (HoEBMSketch, tytuł, logo), brak paska prywatnego i studia w wersji publicznej. Rdzeń kanwy dla testów w `studio/core.js` (nie publikowany).

## [0.9.0] — 2026-11-05 (jedno narzędzie: Akademia, studio, slajdy, szkic)

### Dodane
- Scalone trzy wątki pracy: szkic wzorcowy `reference/energy-map.html` (FIG. 2 „energy map”: tematy, narządy, wysokość, TTE, PCr, źródła), slajdy szkicu (`data/slides/*.json`, `tools/sketch-slides.js`, skill `.claude/skills/sketch-slides`, test `slajdy`) i studio z nagrywaniem rolki.
- Nawigacja widoków prywatnych (`src/studio-nav.js`): **Akademia · Studio rycin · Slajdy szkicu · Szkic** — w studiu rycin, studiu slajdów i szkicu; chowa się po 2 s bez ruchu myszy, znika w trakcie nagrywania, nie ma jej w ramce szkicu ani na stronie publicznej (test `budowa`).
- Studio slajdów online pod tą samą tajną ścieżką co studio rycin: `<STUDIO_PATH>/sketch/` (szkic: `<STUDIO_PATH>/sketch/energy-map.html`).

## [0.8.0] — 2026-11-05 (nowa nazwa: Sports Academy)

### Zmienione
- Nazwa narzędzia: HoEBM Academy → **Sports Academy** (House of EBM) — nagłówek, tytuł strony, opis, „How to cite”, licencja treści, karta pustej ryciny („SPORTS ACADEMY”), nazwy plików nagrań (`sports-academy-fig…`).
- Repozytorium `piotrspychalski/sports-academy`, strona https://piotrspychalski.github.io/sports-academy/ (stary adres `…/hoebm-academy/` przestaje działać; GitHub przekierowuje tylko git i API, nie Pages).
- Klucze pamięci przeglądarki (`hoebm-*`) bez zmian, żeby nie zgubić ulubionych i ustawień.

## [0.7.0] — 2026-11-05 (nagrywanie rolki w studiu)

### Dodane
- Studio: panel ROLKA — gotowa rolka w jednym ujęciu, bez montażu i bez zależności: kamera i mikrofon (wybór urządzeń), zdjęcie albo krótkie wideo z wyprawy (przeciągnij i upuść; wideo wyciszone), podpis, układ pół ekranu / pełny ekran, czasy sceny tytułowej i zdjęcia.
- Scenariusz: karta tytułowa (logo, tytuł wyostrza się z rozmycia) → zdjęcie / wideo z wyprawy → twarz na całym kadrze → rycina z kółkiem kamery. Autor przełącza spacją, strzałką albo pilotem; na rycinie każde „dalej” odtwarza następny kadr, a po ostatnim nagranie kończy się i zapisuje jako MP4 (Chrome) na tym komputerze. Esc przerywa bez zapisu; 1–4 to podgląd scen.
- Układ `reelCam`: rolka z kółkiem kamery w prawym górnym rogu, tytuł zawijany po słowach obok kółka.

### Testy
- `liczby_strefa`: cztery układy; żaden tekst nie wchodzi na kółko kamery.

## [0.6.0] — 2026-11-05 (czytelność rolki)

### Zmienione
- Rolka w studiu: nowy układ `reel` (logicznie 720 × 742) rysowany ze skalą ok. 1,32 dokładnie w strefie bezpiecznej Reels kadru 1080 × 1920. Wszystkie napisy w rolce są ok. 1,3 raza większe (legenda 20 → ok. 26 px w kadrze 1080).
- Rolka pokazuje sceny: najpierw panele A + B (kadry Rest → Hard or long), potem sam panel C (kadry Carbs), z przenikaniem przy starcie kadru „Carbs: ~1 h”. Legenda każdej sceny podaje tylko jej źródła. Trzy panele naraz nie mieściły się w strefie z większymi napisami. Strona publiczna bez zmian (wszystkie panele naraz).
- Papier i ziarno zawsze na całym płótnie, niezależnie od skali układu; `marker` i `hatchBox` mnożą przezroczystość (przenikanie scen).

### Usunięte
- Układ `portrait` (1080 × 1920 bez skalowania), zastąpiony przez `reel`.

### Testy
- `liczby_strefa`: prostokąty paneli ze wszystkich scen w granicach; granice rolki po skalowaniu muszą leżeć w strefie Reels.

## [0.5.0] — 2026-11-05 (czytelność na telefonie)

### Dodane
- Układ `phone` (720 × 1100) dla telefonu trzymanego pionowo: węższe płótno, więc te same czcionki są na ekranie ok. 1,5 raza większe (390 px: skala 0,35 → 0,53; legenda ok. 7 → 11 px). Studio / rolka bez zmian (1080 × 1920).
- Legenda zawija się między słowami, gdy linia nie mieści się w szerokości układu (słowa zachowują rolę i claim — test liczb działa dalej).
- Test liczb i strefy obejmuje trzy układy (432 klatki dla FIG. 1).

## [0.4.2] — 2026-11-05 (kontrola wszystkich widoków)

### Zmienione
- Logo usunięte z ramki ryciny na stronie (zostaje w studiu / rolce); logo w nagłówku strony wyostrza się z rozmycia przy wejściu (motyw „Science made clear”, bez animacji przy prefers-reduced-motion).
- Telefon trzymany poziomo: układ poziomy ryciny (16:9), niższy nagłówek i dok — rycina nie jest już zasłaniana przez dok (skala 0,27 → 0,36).
- Studio na telefonie / tablecie: dotknięcie ryciny = restart nagrania (jak R).

### Naprawione
- Krok „Next / ›” zatrzymywał się na granicy kadrów, więc dok pokazywał następny kadr, a kolejny krok jeden pomijał.
- Rycina na ekranie 1280 × 800 wystawała 12 px poza okno.
- Okno „Before you start” mogło wrócić po szybkim przeładowaniu (zapis dopiero w kolejkowanym zdarzeniu close).
- Obsługa klawiszy odporna na zdarzenia spoza elementów strony.

## [0.4.1] — 2026-11-05 (testy liczb i strefy w CI)

### Dodane
- `tests/liczby_strefa.js` w CI: liczby bez źródła (claims, cytowania, numer FIG), granice układu / strefa bezpieczna Reels, nakładanie się tekstu — dla każdej ryciny, obu układów, całej sekwencji, kadrów i siatki suwaków (FIG. 1: 288 klatek). Sprawdzone na podłożonych błędach (liczba bez claimu, tekst poza strefą, nakładanie).
- `tests/szerokosci.json` + `tools/szerokosci.js`: szerokości znaków zmierzone w Chrome (zgodność z przeglądarką ~0,1%).

## [0.4.0] — 2026-11-05 (układ poziomy na komputer)

### Dodane
- Układy ryciny w rdzeniu (`LAYOUTS`, bieżący `LY`): `portrait` 1080 × 1920 (studio, telefon) i `landscape` 1440 × 810 (komputer). Rama, odczyty i legenda zależą od układu; panele rysują się w prostokątach `LY.boxes`.
- Komputer: tytuł w jednej linii, odczyty na całą szerokość, panele A | B | C obok siebie, rycina na pełną szerokość (do 1400 px), opis pod nią w dwóch kolumnach. Na ekranie 1440 × 900 skala ok. 0,85 (wcześniej ok. 0,35).
- FIG. 1: wysokie panele w układzie poziomym (większe serce i narządy, wyższy wykres B, wyższe słupki C, opis progu Costa nad słupkami).

### Bez zmian
- Studio (rolka) i telefon: ten sam układ pionowy co w 0.3.1.

## [0.3.1] — 2026-11-04 (czytelność)

### Zmienione
- Widoki publiczne pokazują tylko obszar treści ryciny (1080 × 1030 zamiast pełnego 9:16 z pasami pod interfejs Reels); na komputerze scena do 880 px szerokości (wcześniej ok. 360 px). Pełne 9:16 tylko w studiu.
- FIG. 1: najmniejsze napisy powiększone (osie, podpisy, legenda 20 px, opisy panelu C); bez nakładania się tekstu i bez wyjścia poza strefę bezpieczną (sprawdzone na logu tekstu).
- Telefon: zamknięty arkusz opisu ukryty niezależnie od animacji (wcześniej mógł zostać widoczny).

## [0.3.0] — 2026-11-04 (FIG. 1 opublikowana)

### Zmienione
- Costa 2017 (`gi-threshold`): cytat sprawdzony w pełnym tekście (PDF, abstrakt, s. 246) — brzmienie identyczne, zapis VO2max z indeksem dolnym. Claim `verified`, FIG. 1 · GUT `published`.
- Sprawdzenie ręczne przed publikacją (log tekstu, cała sekwencja): każda liczba ma claim albo rolę strukturalną (FIG, oś, cytowanie); żaden tekst poza strefą bezpieczną. Automatyczny test tego samego — do zrobienia.

## [0.2.0] — 2026-11-04 (trzy widoki, FIG. 1 jako szkic)

### Dodane
- Trzy widoki z jednego źródła: komputer i telefon (publiczne, telefon jak w SURGITOME: menu, dok z kadrami, gesty, arkusz opisu) oraz prywatne studio do nagrywania (telefon 9:16 na komputerze; lokalnie `studio/index.html`, online pod ścieżką z sekretu `STUDIO_PATH`, `noindex`).
- Zegar sekwencji z kadrami, krok „Next” (kadry → następna rycina), pilot do prezentacji (PageUp/PageDown), suwaki z modułu ryciny.
- FIG. 1 · GUT (szkic): port wzorca (panele A, B) + panel C (węglowodany wg czasu wysiłku, Jeukendrup 2014; próg Costa 2017). Źródła i claims w rejestrze; `gi-threshold` = `to_verify` (zapis VO2max do sprawdzenia w pełnym tekście), więc rycina nie jest publikowana.
- Znak wodny „DRAFT · NOT FOR PUBLICATION” na szkicach.

### NIE zrobione
- Testy „liczby bez źródła” i „strefa bezpieczna” na logu tekstu (log już działa), zrzuty i determinizm w `lab-tools`, samouczek, QR, `CITATION.cff`/Zenodo.
- Weryfikacja Costa 2017 w pełnym tekście → publikacja FIG. 1.

## [0.1.0] — 2026-11-04 (M0b, szkielet)

### Dodane
- `build.js`: składanie `data/` + `src/core` + `src/app` do jednego `dist/index.html` (bez zależności, jak SURGITOME).
- Rejestr: `data/sources.json` + `data/figures/<id>.json` (jedna rycina na plik), walidacja w `tools/registry.js`; build przerywa się przy błędach.
- Tokeny marki House of EBM w `src/shell.html` (jedno źródło), odczyt w `src/core/01-tokeny.js`.
- Rdzeń: seeded RNG, ziarno papieru, log tekstu (dla testów), zakreślacz, rama ryciny (FIG. n · SERIA, logo, tytuł z motywem „Science made clear”, legenda), nakładka strefy bezpiecznej Reels (klawisz S).
- Aplikacja: serie, lista rycin, wyszukiwarka, ulubione, panel opisu z piśmiennictwem według ról, okna „Before you start”, „Sources”, „How to cite”, wersja na telefon, podgląd szkiców `?preview` tylko lokalnie.
- Testy szybkie w CI: budowa, rejestr i claims, zakazane treści (dawki, nazwy handlowe), kontrast tokenów (granat 6,35:1, fiolet 10,54:1, krew 5,18:1).
- Licencje: MIT (kod), CC BY 4.0 (treść), logo i nazwa: all rights reserved.

### NIE zrobione (następne kamienie)
- M1: zegar sekwencji, kadry, suwaki z rejestru, tryb `#record`, prymitywy (osie, krzywe, przepływ, słupki, kreskowanie), FIG. 1 GUT z panelami A/B/C.
- M1: testy „liczby bez źródła” i „strefa bezpieczna” (wymagają pierwszej ryciny); samouczek; kod QR.
- Zrzuty Playwright 1080×1920 i telefon, determinizm, reduced motion: w prywatnym `lab-tools/hoebm-academy`.
- `CITATION.cff`, `.zenodo.json`, DOI z Zenodo (przy wydaniu v1.0.0).
