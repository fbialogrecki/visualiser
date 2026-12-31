# Ściąga na imprezę

## Start

1. Włącz Wi-Fi i połącz komputer z siecią `lightcp` (dawniej `freeDMX_AP_F2C749`). Internet może zostać na kablu.
2. W terminalu, w folderze projektu:

   ```bash
   bun run party
   ```

   Zostaw to okno otwarte. Gdyby serwer padł, sam wstanie.
3. W drugim terminalu otwórz obraz na pełnym ekranie:

   ```bash
   bun run show
   ```

   To osobne okno Chromium z własnymi ustawieniami, więc lampy ustawiaj zawsze w nim. Wyjście: `Alt+F4`.
   Nie używaj zamiast tego klawisza `F` w zwykłym oknie: taki pełny ekran znika po odświeżeniu strony.
4. **Sterowanie lampami** jest domyślnie włączone. Jeśli wcześniej je wyłączyłeś, włącz je w panelu pod zębatką.

## Start na laptopie z Windowsem

1. Raz, z internetem: otwórz PowerShell i zainstaluj Bun w sprawdzonej wersji:

   ```powershell
   iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.4.4"
   ```

   Najlepiej mieć też przeglądarkę Chrome. Bez niej obraz otworzy się w Edge.
2. Rozpakuj cały folder, na przykład na pulpit. Nie uruchamiaj niczego z wnętrza pliku ZIP.
3. Podłącz telewizor i przez `Win+P` wybierz „Duplikuj” albo „Tylko drugi ekran”.
4. Połącz Wi-Fi z `lightcp` (dawniej `freeDMX_AP_F2C749`) i zaznacz automatyczne łączenie. Windows ostrzeże o braku internetu, to normalne.
   W innych zapisanych sieciach w pobliżu wyłącz automatyczne łączenie, żeby laptop do nich nie przeskoczył.
5. Kliknij dwukrotnie `windows.bat`. Serwer działa w zminimalizowanym oknie „Visualiser - serwer”. Nie zamykaj go.
   Jeśli zapora zapyta o Bun, zezwól.
6. Lampy ruszą automatycznie. Jeśli wcześniej wyłączyłeś **Sterowanie lampami**, włącz je w panelu pod zębatką.

Przed imprezą: laptop na zasilaczu, w ustawieniach zasilania uśpienie i wyłączanie ekranu na „Nigdy”, zamknięcie pokrywy na
„Nic nie rób”, wstrzymane aktualizacje Windows i tryb „Nie przeszkadzać”.

**Zamykanie na Windowsie:**

1. Wyłącz **Sterowanie lampami** w ustawieniach, jeśli lampy mają zgasnąć.
2. `Esc` wychodzi z pełnego ekranu, potem zamknij okno krzyżykiem. `Alt+F4` zamyka obraz od razu. `F` wraca na pełny ekran.
3. Zamknij okno „Visualiser - serwer” na pasku zadań.

Gdy niżej jest mowa o `Ctrl+C` w oknie `bun run party`, na Windowsie zamknij okno serwera.
Ustawienia zapisują się osobno na każdym komputerze, więc lampy ustawiaj na tym, który będzie grał na imprezie.

## Pierwsze ustawienie lamp

| Lampa | Tryb | Adres | Strefa |
|---|---|---|---|
| Pilot 250 lewy | 15 kanałów | 1 | lewa |
| TourLED lewy | ARC.2 | 16 | lewa |
| Quad Phase HP | 4 kanały | 20 | góra-lewa |
| Revo 4 | 4CH | 24 | góra-prawa |
| TourLED prawy | ARC.2 | 28 | prawa |
| Pilot 250 prawy | 15 kanałów | 32 | prawa |

Adres to pierwszy kanał lampy, a każda zajmuje ich kilka (Pilot 15, reszta po 4). Dlatego adresy nie mogą iść po kolei 1, 2, 3.
Strony liczy się od strony publiczności.

Tryby w menu lamp:

- **TourLED:** `PERS` → `RGBW` → `ARC.2`. W innym trybie lampa jest ciemna, świeci złym kolorem albo miga.
- **Revo 4:** `CHND` → `4CH`. W trybie `256C` świeci tylko kilka różnokolorowych punktów obok siebie.
- **Pilot 250:** adres 032 prawej głowicy wpisz w jej menu i zatwierdź przez `ENTER`.

1. W Pilotach włącz w menu 16 Bit Resolution oraz sterowanie lampą i resetem z kontrolera. Bez tego mają mniej kanałów:
   wtedy wybierz w panelu tryb 14 lub 12.
2. W panelu, w części **Lampy**, kliknij **Sprawdź** przy każdej lampie po kolei. Ma się zapalić tylko ta jedna.
3. Piloty: przesuwaj **Koło kolorów**, aż światło będzie czerwone. Potem ustaw środek i zakres ruchu tak, żeby nie świeciły
   ludziom w oczy. Szybkość zmienia suwak **Tempo głowic** w części Światła.
   Przyciski **Test pozycji** od razu ustawiają głowicę i nie zmieniają zapisanych ustawień. Po **Zatrzymaj test** lampy
   wracają do pokazu. Test sam się kończy po 2 minutach albo po zamknięciu panelu.
   Jeśli głowica jedzie na pozycję powoli, przestaw **Szybkość silników** na drugi koniec, 0 albo 255.
4. Przy zmianie sceny (klawisz `N`) głowy mają się zbliżać do siebie nad DJ-em. Jeśli któraś jedzie na zewnątrz, włącz
   w jej menu odwrócenie obrotu (Invert Pan).
5. Zostaw całość na co najmniej godzinę i sprawdź, czy lampy nie zaczynają się spóźniać.

## Szybka próba nowych scen

1. Przy pierwszym starcie tej wersji aplikacja włącza sterowanie i **Układ na scenę** także w zapisanym profilu.
   Ustawia czerwień, jasność 75%, przyciemnienie o sile 90%, czułość 70%, przerwę 3 s, tempo głowic 80%
   i pulsowanie LED 75%. Symetria jest wyłączona, a fala, oddychanie i przygaszanie przy białym tle włączone.
   Późniejsze zmiany w panelu zostają zapisane.
2. Zamknij panel. Strzałkami ← i → przechodź między scenami. Zaraz po **Shockwave** znajdziesz sześć nowych.
   Na każdej zatrzymaj się na kilkadziesiąt sekund, żeby zobaczyć również biel.
3. W **Obraz → Limit rozdzielczości** możesz podnieść domyślny limit Full HD do 1440p lub 4K.
   Aplikacja nie przekracza rozdzielczości ekranu. Sprawdź płynność podczas przejścia między dwiema scenami.

| Sceny | Co obserwować |
|---|---|
| Modular i Puzzle | Przez ścianę kostek lub klocków idą fale i ją rozsuwają, a lampy rozjaśniają się tam, gdzie właśnie jest fala. W Puzzle strony pracują niezależnie. |
| Silk i Drift | Lampy rozjaśniają się kolejno w kierunku, w którym płynie jasna fałda lub fala obracających się monet. |
| Velvet i Infinity | Głowice kreślą ósemki. Obrót plis wokół otworu i zgrubienia biegnące po wstędze prowadzą akcenty po lampach. |

W tych scenach ruch obrazu steruje też obrotem Quad Phase i zmianami wzoru Revo. Co trzeci wykryty akcent
może przejść w biel na LED-ach, jeśli sygnał jest wystarczająco mocny. Piloty zachowują ustawienie koła kolorów.
W **Podglądzie stref na żywo** widać sygnał przekazywany przez obraz. Aplikacja nie analizuje muzyki.

## Co lampy robią same

- Lampy świecą cały czas. Efekt przygasza je najwyżej do około jednej trzeciej jasności spoczynkowej,
  a pulsowanie LED parów mocniej, ale nigdy do zera.
- Quad Phase i Revo 4 nie mają ściemniacza, więc przy efekcie Quad Phase kręci się szybciej, a Revo
  przeskakuje o wzór dalej. Poza sześcioma nowymi scenami Revo zmienia wzór także co około 1,2 s.
- W scenach **radar** i **shockwave** światło idzie za obrazem: lampy rozjaśniają się po kolei, gdy dobiega do nich wiązka
  albo fala. Kolejność wynika z miejsca lamp zapisanego w `src/lights/layout.ts`. Po przewieszeniu lamp popraw ten plik
  i uruchom `bun run build`.

- LED pary pulsują na zmianę, lewy i prawy. Głębokość zmienia suwak **Pulsowanie LED parów**.
  W **Radar**, **Shockwave** i sześciu nowych scenach pulsowanie ustępuje miejsca sygnałowi z obrazu.

## Gdy coś nie działa

| Objaw | Co zrobić |
|---|---|
| Panel mówi, że komputer nie jest w sieci lamp | Windows przeskoczył do innej sieci. Połącz Wi-Fi z `lightcp`, a w tamtej sieci wyłącz automatyczne łączenie. |
| Lampy stoją, panel mówi „Wysyłam sygnał” | Sieć jest dobra. Sprawdź kabel DMX i zasilanie, a na lampach adres i tryb z tabeli wyżej. |
| Lampy nie reagują po włączeniu | Sprawdź adres IP `192.168.4.1`, Net, Subnet i Universe `0`. Zamknij Light Captain na tablecie. |
| Lampy świecą spokojnie i nie reagują | Strona jest zminimalizowana, zamknięta albo otwarta drugi raz. Zostaw jedną kartę, wyłącz i włącz Sterowanie lampami. |
| Lampy się spóźniają | Podłącz freeDMX do routera (zakładka Network w `http://192.168.4.1`) i wpisz jego nowy adres IP w panelu. |
| Pilot rusza się, ale nie świeci | W jego menu wybierz `LAMP` → `On`. Sprawdź też wyświetlacz. `L.Hot`: żarnik stygnie, po około 10 minutach zapali się sam. `L.Err`: żarnik nie odpala. Zielona dioda przy wyświetlaczu ma świecić, bo to znaczy, że dochodzi DMX. |
| Lampy reagują za rzadko albo za często | **Czułość** i **odstęp** w panelu, ewentualnie ilość kolorowych kształtów. |
| Sterowanie wyłączone, a lampy dalej świecą | Włącz je i wyłącz jeszcze raz. Jeśli to nie pomoże, zatrzymaj serwer: `Ctrl+C` w oknie `bun run party`. |
| Obraz padł, a chcesz użyć Light Captain | Zatrzymaj też serwer: `Ctrl+C` w oknie `bun run party`. Inaczej dalej będzie nadawał do lamp. |
| Kłopot z lampami w trakcie imprezy | Wyłącz **Sterowanie lampami**. Obraz działa dalej, a lampy przejmuje Light Captain. |

**Koniec imprezy:** najpierw wyłącz Sterowanie lampami, dopiero potem zamknij stronę. Po samym zamknięciu strony lampy
świecą dalej spokojnym światłem.

Dwa sterowniki naraz będą się nadpisywać, więc przed użyciem Light Captain zawsze wyłącz Sterowanie lampami.
