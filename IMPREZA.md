# Ściąga na imprezę

## Start

1. Włącz Wi-Fi i połącz komputer z siecią `freeDMX_AP_F2C749`. Internet może zostać na kablu.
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
4. Rusz myszą, kliknij zębatkę i włącz **Sterowanie lampami**.

## Start na laptopie z Windowsem

1. Raz, z internetem: otwórz PowerShell i zainstaluj Bun w sprawdzonej wersji:

   ```powershell
   iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.4.4"
   ```

   Najlepiej mieć też przeglądarkę Chrome. Bez niej obraz otworzy się w Edge.
2. Rozpakuj cały folder, na przykład na pulpit. Nie uruchamiaj niczego z wnętrza pliku ZIP.
3. Podłącz telewizor i przez `Win+P` wybierz „Duplikuj” albo „Tylko drugi ekran”.
4. Połącz Wi-Fi z `freeDMX_AP_F2C749` i zaznacz automatyczne łączenie. Windows ostrzeże o braku internetu, to normalne.
   W innych zapisanych sieciach w pobliżu wyłącz automatyczne łączenie, żeby laptop do nich nie przeskoczył.
5. Kliknij dwukrotnie `windows.bat`. Serwer działa w zminimalizowanym oknie „Visualiser - serwer”. Nie zamykaj go.
   Jeśli zapora zapyta o Bun, zezwól.
6. Rusz myszą, kliknij zębatkę i włącz **Sterowanie lampami**.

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
| Pilot 250 prawy | 15 kanałów | 16 | prawa |
| TourLED lewy | ARC.2 | 31 | lewa |
| TourLED prawy | ARC.2 | 35 | prawa |
| Quad Phase HP | 4 kanały | 39 | góra-lewa |
| Revo 4 | 4CH | 43 | góra-prawa |

Strony liczy się od strony publiczności.

1. W Pilotach włącz w menu 16 Bit Resolution oraz sterowanie lampą i resetem z kontrolera. Bez tego mają mniej kanałów:
   wtedy wybierz w panelu tryb 14 lub 12.
2. W panelu, w części **Lampy**, kliknij **Sprawdź** przy każdej lampie po kolei. Ma się zapalić tylko ta jedna.
3. Piloty: przesuwaj **Koło kolorów**, aż światło będzie czerwone. Potem ustaw środek i zakres ruchu tak, żeby nie świeciły
   ludziom w oczy. Głowa jedzie do nowego miejsca powoli, to celowe.
4. Przy zmianie sceny (klawisz `N`) głowy mają się zbliżać do siebie nad DJ-em. Jeśli któraś jedzie na zewnątrz, włącz
   w jej menu odwrócenie obrotu (Invert Pan).
5. Zostaw całość na co najmniej godzinę i sprawdź, czy lampy nie zaczynają się spóźniać.

## Co lampy robią same

- Lampy świecą cały czas. Efekt przygasza je najwyżej do około jednej trzeciej jasności spoczynkowej, nigdy do zera.
- Quad Phase i Revo 4 nie mają ściemniacza, więc przy efekcie Quad Phase kręci się szybciej, a Revo zmienia wzór.
- W scenach **radar** i **shockwave** światło idzie za obrazem: lampy rozjaśniają się po kolei, gdy dobiega do nich wiązka
  albo fala. Kolejność wynika z miejsca lamp zapisanego w `src/lights/layout.ts`. Po przewieszeniu lamp popraw ten plik
  i uruchom `bun run build`.

## Gdy coś nie działa

| Objaw | Co zrobić |
|---|---|
| Lampy stoją, panel mówi „Połączono” | To połączenie z programem na komputerze, nie z lampami. Sprawdź Wi-Fi i zasilanie freeDMX. |
| Lampy nie reagują po włączeniu | Sprawdź adres IP `192.168.4.1`, Net, Subnet i Universe `0`. Zamknij Light Captain na tablecie. |
| Lampy świecą spokojnie i nie reagują | Strona jest zasłonięta, zamknięta albo otwarta drugi raz. Zostaw jedną kartę, wyłącz i włącz Sterowanie lampami. |
| Lampy się spóźniają | Podłącz freeDMX do routera (zakładka Network w `http://192.168.4.1`) i wpisz jego nowy adres IP w panelu. |
| Lampy reagują za rzadko albo za często | **Czułość** i **odstęp** w panelu, ewentualnie ilość kolorowych kształtów. |
| Sterowanie wyłączone, a lampy dalej świecą | Włącz je i wyłącz jeszcze raz. Jeśli to nie pomoże, zatrzymaj serwer: `Ctrl+C` w oknie `bun run party`. |
| Obraz padł, a chcesz użyć Light Captain | Zatrzymaj też serwer: `Ctrl+C` w oknie `bun run party`. Inaczej dalej będzie nadawał do lamp. |
| Kłopot z lampami w trakcie imprezy | Wyłącz **Sterowanie lampami**. Obraz działa dalej, a lampy przejmuje Light Captain. |

**Koniec imprezy:** najpierw wyłącz Sterowanie lampami, dopiero potem zamknij stronę. Po samym zamknięciu strony lampy
świecą dalej spokojnym światłem.

Dwa sterowniki naraz będą się nadpisywać, więc przed użyciem Light Captain zawsze wyłącz Sterowanie lampami.
