# TeamUp – ekrany

Źródło: arkusz „TeamUp – lista ekranów MVP” (stan 16.12.2026) i kanwa „TeamUp – Ekrany” (hi-fi).
Każdy ekran ma kod (SG, DG, MG, OG, LG). Szukaj po kodzie albo po WO.

- **MVP** = priorytet wysoki. Ekrany z priorytetem średnim są zaprojektowane, ale w MVP ich nie implementujemy.
- **Hi-fi**: plik HTML w `docs/ekrany/` (motyw ciemny, szerokość 390 px). To wzorzec wyglądu,
  nie kod do skopiowania: style są wpisane na sztywno, więc przy implementacji zamieniaj
  wartości na tokeny i komponenty z `docs/design-system.md` (tabela „hex → token” na końcu tamtego pliku).
  Teksty w plikach (np. „Hala Wisła”, „Rayan organizuje”) to dane przykładowe.
- **Status**: Hi-fi (gotowy projekt), Zweryfikowane (ustalone bez hi-fi – projektuj według design systemu),
  Do weryfikacji (zawartość ustalona, wygląd do zaprojektowania przy implementacji),
  Do zaprojektowania (zawartość wypisana z historii, układ i wygląd dopiero powstaną).
- Błędy walidacji, stany ładowania i puste pola to warianty komponentów, nie osobne ekrany.

> **Uwaga: nieaktualne we wzorcach hi-fi (decyzja 179).** Przy płatności poza serwisem nie ma minimum Graczy, a Cena jest stała.
> Zaimplementowane już ekrany SG-01 – SG-05 (`strona-gry_01` – `strona-gry_05`) mają we wzorcach „minimum 8 Graczy” i „może spaść do…”.
> Tych tekstów **nie implementujemy**: poprawny jest kod. Pozostałe wzorce mają stałą Cenę (28.12.2026).

## Spis

| Kod | Ekran | Wariant | MVP | Status | Hi-fi |
|---|---|---|---|---|---|
| SG-01 | Strona Gry | osoba niezapisana, są wolne miejsca | tak | Hi-fi | strona-gry_01_bazowy.html |
| SG-02 | Strona Gry | Gra pełna | tak | Hi-fi | strona-gry_02_pelna.html |
| SG-03 | Strona Gry | Zapis: imię, e-mail, sposób płatności | tak | Hi-fi | strona-gry_03_zapis-dane.html |
| SG-04 | Strona Gry | Zapis: kod z e-maila | tak | Hi-fi | strona-gry_04_zapis-kod.html |
| SG-05 | Strona Gry | Zapis wygasł | tak | Hi-fi | strona-gry_05_zapis-wygasl.html |
| SG-06 | Strona Gry | na Liście Gry, BLIK: Do zapłaty | tak | Hi-fi | strona-gry_06_blik-do-zaplaty.html |
| SG-07 | Strona Gry | na Liście Gry, BLIK: Czeka na potwierdzenie | tak | Hi-fi | strona-gry_07_blik-czeka.html |
| SG-08 | Strona Gry | na Liście Gry, BLIK: Niepotwierdzona | tak | Hi-fi | strona-gry_08_blik-niepotwierdzona.html |
| SG-09 | Strona Gry | na Liście Gry, BLIK: Potwierdzona | tak | Hi-fi | strona-gry_09_blik-potwierdzona.html |
| SG-10 | Strona Gry | na Liście Gry, gotówka | tak | Hi-fi | strona-gry_10_gotowka.html |
| SG-11 | Strona Gry | na Liście rezerwowej | tak | Hi-fi | strona-gry_11_rezerwa.html |
| SG-12 | Strona Gry | wypisany | tak | Hi-fi | strona-gry_12_wypisany.html |
| SG-13 | Strona Gry | usunięty przez Organizatora | tak | Hi-fi | strona-gry_13_usuniety.html |
| SG-14 | Strona Gry | Gra odwołana | tak | Hi-fi | strona-gry_14_odwolana.html |
| SG-15 | Strona Gry | Gra rozpoczęta lub zakończona (osoba niezapisana) | tak | Hi-fi | strona-gry_15_zakonczona.html |
| SG-16 | Strona Gry | w przeglądarce Messengera / Facebooka | tak | Zweryfikowane | – |
| DG-01 | Dodaj Grę | krok 1: gdzie, kiedy i dla kogo | tak | Hi-fi | dodaj-gre_01_krok1.html |
| DG-02 | Dodaj Grę | krok 2: miejsca i koszty | tak | Hi-fi | dodaj-gre_02_krok2.html |
| DG-03 | Dodaj Grę | krok 3: płatność poza serwisem | tak | Hi-fi | dodaj-gre_03_krok3-poza-serwisem.html |
| DG-04 | Dodaj Grę | krok 3: płatność online | nie | Hi-fi | dodaj-gre_04_krok3-online.html |
| DG-05 | Dodaj Grę | krok 3 online: brak Konta / Rachunku do Wypłat | nie | Hi-fi | dodaj-gre_05_…bez-konta, _06_…brak-rachunku, _07_…stripe |
| DG-06 | Dodaj Grę | krok 3 online: Rachunek w weryfikacji | nie | Hi-fi | dodaj-gre_08_krok3-online-weryfikacja.html |
| DG-07 | Dodaj Grę | krok 4: informacje dodatkowe | tak | Hi-fi | dodaj-gre_09_krok4.html |
| DG-08 | Dodaj Grę | krok 5: podsumowanie | tak | Hi-fi | dodaj-gre_10_krok5-podsumowanie.html |
| DG-09 | Dodaj Grę | krok 5: założenie Konta przy Utwórz Grę | tak | Hi-fi | dodaj-gre_11_krok5-bez-konta.html, dodaj-gre_12_krok5-kod.html |
| DG-10 | Dodaj Grę | Gra utworzona: link i treść posta | tak | Hi-fi | dodaj-gre_13_gra-utworzona.html |
| DG-11 | Dodaj Grę | blokada tworzenia Gier | tak | Zweryfikowane | – |
| DG-12 | Dodaj Grę | okno: porzucenie formularza | tak | Zweryfikowane | – |
| MG-01 | Moje Gry | Gram: nadchodzące i minione | tak | Hi-fi | moje-gry_01_gram.html |
| MG-02 | Moje Gry | Gram: brak Gier | tak | Hi-fi | moje-gry_02_gram-brak-gier.html |
| MG-03 | Moje Gry | Organizuję: widok Gier | tak | Hi-fi | moje-gry_03_organizuje-gry.html |
| MG-04 | Moje Gry | Organizuję: brak Gier | tak | Hi-fi | moje-gry_04_organizuje-brak-gier.html |
| MG-05 | Moje Gry | Organizuję: widok Serii Gier | tak | Hi-fi | moje-gry_05_organizuje-serie.html |
| MG-06 | Moje Gry | Seria Gier: szczegóły | tak | Hi-fi | moje-gry_06_seria-szczegoly.html |
| MG-07 | Moje Gry | okno: wyłączenie Serii Gier | tak | Hi-fi | moje-gry_07_wylaczenie-serii.html |
| MG-08 | Moje Gry | niezalogowany | tak | Hi-fi | moje-gry_08_niezalogowany.html |
| OG-01 | Panel Gry Organizatora | Lista Gry, Wpłaty i działania | tak | Hi-fi | panel-organizatora_01 … _09, _14, _15 (poza MVP: _07, _10 … _13) |
| LG-01 | Logowanie | podanie e-maila | tak | Do weryfikacji | – |
| LG-02 | Logowanie | kod z e-maila | tak | Do weryfikacji | – |
| LG-03 | Logowanie | e-mail bez Konta: założenie Konta | tak | Do weryfikacji | – |

---

## Strona Gry

### SG-01 Wariant bazowy: osoba niezapisana, są wolne miejsca
**Kto:** osoba z linkiem albo z Katalogu Gier (zalogowana lub nie). **WO:** WO-05-4, WO-05-5, WO-05-6, WO-01-3, WO-01-11, WO-01-12, WO-12-2, WO-30-1, WO-30-2.

**Widzi:** termin (data, godzina rozpoczęcia i zakończenia), Obiekt sportowy, poziom, Rodzaj składu, stałą Cenę (decyzja 179) i Cenę dla posiadaczy karty Multisport (jeśli ustawiona), Okres zwrotu, dopuszczone sposoby płatności, Informacje dodatkowe (jeśli są), kto organizuje, liczbę zapisanych i limit miejsc (z miejscem Organizatora, gdy gra). Bez imion Graczy i bez danych do przelewu.
**Robi:** Zapisz się, Zgłoś Grę (wymaga zalogowania), wyjście ze Strony Gry.

**Uwagi:**
- Poza MVP, bo tylko przy płatności online: rozbicie Ceny na Składkę i prowizję (WO-01-5), minimum Graczy (WO-01-4). Bez podglądu Konta Organizatora (decyzja 166).
- Zablokowane Konto: zapis niemożliwy, przy próbie informacja o blokadzie (WO-34-4) – stan przycisku.
- Wyjście: z serwisu – powrót do poprzedniego ekranu; z linku – strona główna TeamUp.
- Godzina zakończenia pod zegarem jako „do 21:00”; karta Multisport, sposoby płatności i Okres zwrotu w jednej ramce (PriceBlock).

### SG-02 Gra pełna
**Kto:** jak SG-01. **WO:** WO-16-8, WO-16-9, WO-25-1, WO-25-2.

Jak SG-01, ale **widzi** liczbę osób na Liście rezerwowej zamiast wolnych miejsc; przed zapisem Okres zwrotu i informację o automatycznym awansie. **Robi:** Zapisz się na Listę rezerwową zamiast Zapisz się.

**Uwagi:** „Powiadom mnie” (HU-25, dzwonek na piłce) ma priorytet średni – w MVP pomijamy. W MVP (płatność poza serwisem) rezerwowy nie płaci, więc informacja o prowizji z WO-16-8 odpada.

### SG-03 Zapis: imię, e-mail i sposób płatności
**Kto:** osoba niezalogowana. **WO:** WO-15-2, WO-15-6, WO-15-7, WO-15-8.

**Widzi:** pola Imię i E-mail, wybór BLIK albo gotówka (tylko gdy Organizator dopuścił gotówkę), „Mam kartę Multisport” (tylko gdy Gra ma Cenę dla posiadaczy karty), informację o przetwarzaniu danych (RODO). **Robi:** wpisuje dane, wybiera sposób płatności, Dalej albo Wstecz.

**Uwagi:** zalogowany Gracz pomija imię i e-mail (WO-15-1), ale nadal wybiera sposób płatności i kartę – ten sam arkusz z samymi wyborami. Osoba z Kontem, ale niezalogowana, zapisuje się tak samo; kod z e-maila potwierdza adres (decyzja 165). Kto potwierdził e-mail, ale nie ma jeszcze Konta, podaje tylko imię; Konto powstaje razem z Zapisem. Zamiast hi-fi „[Informacja o przetwarzaniu danych i link do regulaminu]” jest zdanie: „Imię zobaczą Organizator i Gracze z listy, a e-mail posłuży do potwierdzenia zapisu i wiadomości o Grze.” Organizator nie zapisuje się na własną Grę (decyzja 177): zamiast przycisku widzi „To Twoja Gra”.

**Mieści się bez przewijania** na 390×660 (iPhone z paskami przeglądarki). Dlatego pod Imieniem nie ma podpowiedzi (to samo mówi zdanie o danych), a pod E-mailem jest jedna linia: „Wyślemy kod. Masz Konto? Wpisz ten sam e-mail.” Gdy trzeba przewijać, dół karty zanika.

**Po zapisie i odmowy:** w tym samym arkuszu. Nad tytułem jest ikona w kółku (design-system.md, Sheet). Po zapisie „Miejsce jest Twoje”, termin, miejsce, „Kwotę i sposób zapłaty masz na Stronie Gry.” i „Przejdź do Gry” (tylko raz, potem strona to SG-06 albo SG-10). Odmowy mają przycisk „Rozumiem” i tytuły: „Ktoś był szybszy”, „Masz już miejsce”, „Jesteś już na Liście rezerwowej”, „Organizator usunął Cię z tej Gry”, „Gra odwołana”, „Ta Gra już się rozpoczęła”, „To Twoja Gra”, „Tu zapłacisz tylko BLIK-iem”, „Nie ma takiej Gry”. Teksty są w `src/lib/signup/messages.ts`. O tym, że e-mail jest już zapisany albo usunięty z Gry (WO-06-7), osoba niezalogowana dowiaduje się dopiero po kodzie, żeby nikt nie sprawdził cudzego adresu.

### SG-04 Zapis: potwierdzenie kodem z e-maila (2 min)
**Kto:** osoba niezalogowana. **WO:** WO-15-2, WO-15-3, WO-15-5, WO-26-4, WO-04-5.

**Widzi:** informację, że jest zapisany i miejsce jest trzymane, licznik 2 minut i co się stanie po jego upływie, pole na kod, Listę Gry z samymi liczbami (siebie jako „1 osoba w trakcie zapisu”). **Robi:** wpisuje kod, Potwierdź, Wyślij kod ponownie, Zmień e-mail.

**Uwagi:** kod wysyła się sam po szóstej cyfrze, jak w LG-02. Nowy kod nie wydłuża 2 minut. Na dole ramki z licznikiem jest pasek czasu w `teal`; przez ostatnie 10 s pasek i licznik są w `accent`. „Zmień e-mail” zwalnia miejsce i wraca do SG-03 z wpisanymi danymi. Po zamknięciu arkusza miejsce dalej czeka, a przycisk na stronie to „Potwierdź zapis”; po odświeżeniu arkusz otwiera się sam. Po kodzie arkusz pokazuje „Miejsce jest Twoje” i „Przejdź do Gry”, a strona imiona, kwotę i BLIK (SG-06). Ten sam ekran przy zapisie na Listę rezerwową (WO-16-2, WO-16-3) – inny komunikat. Po upływie czasu → SG-05. Gdy Organizator odwoła Grę w trakcie: kod można dokończyć, ale zapis nie jest możliwy (WO-04-5).

### SG-05 Zapis wygasł
**Kto:** osoba niezalogowana. **WO:** WO-15-5, WO-16-5.

Jak SG-01 albo SG-02 (zależnie od wolnych miejsc), ale **widzi** informację, że czas minął i miejsce zostało zwolnione. **Robi:** Zapisz się ponownie.

**Uwagi:** najpierw w arkuszu, raz: „Czas minął, zwolniliśmy miejsce” i „Zapisz się ponownie”, które otwiera formularz z wpisanymi danymi, a bez wolnych miejsc „Rozumiem”. Na stronie widać ją przez godzinę od zapisu, także po odświeżeniu i powrocie z poczty. Kto zdążył potwierdzić e-mail, ale nie zdążył z miejscem, jest już zalogowany i zapisuje się bez kodu.

### SG-06 Na Liście Gry, BLIK: Do zapłaty (wariant bazowy zapisanego Gracza)
**Kto:** Gracz. **WO:** WO-26-1, WO-12-1, WO-12-3, WO-12-7, WO-19-1, WO-01-11, WO-30-1.

Jak SG-01, ale **widzi** imiona Graczy z Listy Gry (Organizator, gdy gra, bez statusu Wpłaty) z uproszczonym statusem Wpłaty innych („Do zapłaty” albo „Potwierdzona”); swój pełny status Wpłaty; kwotę i dane do przelewu (numer do BLIK-a). **Robi:** BLIK wysłany; zmiana sposobu płatności na gotówkę (gdy dopuszczona, do rozpoczęcia Gry); Wypisz się zamiast Zapisz się; Zgłoś Gracza obok Zgłoś Grę.

**Uwagi:**
- Inni Gracze widzą tylko „Do zapłaty” albo „Potwierdzona”; „Czeka na potwierdzenie”, „Niepotwierdzona” i gotówka są dla nich „Do zapłaty”.
- Wpłata 0 zł: przy „Ty” „za darmo”, przy innych „karta Multisport” (tylko gdy dzięki karcie nic nie płacą). Gdy cała Gra jest za darmo, przy innych nie ma nic.
- Wypisz się: przed potwierdzeniem pokazać skutki (Okres zwrotu) – AD-03.
- Bez Terminu wpłaty (decyzja 151): Gracz płaci do rozpoczęcia Gry albo na miejscu.
- Kwota (SG-06 – SG-10, decyzja 179): Cena Gracza, stała od zapisu, taka sama przed Grą i po jej rozpoczęciu. Z kartą Multisport to Cena dla posiadaczy karty.
- Po zapłaceniu (SG-07, SG-09): „Zapłacono X”, bez numeru do BLIK-a. Potwierdzona Wpłata ma przed Grą tytuł „Opłacone, do zobaczenia na miejscu”, a od rozpoczęcia „Opłacone”.
- Zrobiony jest sam odczyt. Działania z „Robi” (SG-06 – SG-10) są w Sprincie 2.
- W interfejsie przycisk „BLIK wysłany” (w dokumentacji „Wysłałem”).

### SG-07 Na Liście Gry, BLIK: Czeka na potwierdzenie
**Kto:** Gracz. **WO:** WO-12-4, WO-12-8.

Jak SG-06, ale status „Czeka na potwierdzenie”. **Robi:** Cofnij „BLIK wysłany”; bez zmiany sposobu płatności.

### SG-08 Na Liście Gry, BLIK: Niepotwierdzona
**Kto:** Gracz. **WO:** WO-12-5, WO-12-8.

Jak SG-06, ale status „Niepotwierdzona” z informacją, że Organizator nie otrzymał przelewu. **Robi:** ponownie BLIK wysłany; bez zmiany sposobu płatności.

**Uwagi:** Gracz dostaje też e-mail o niepotwierdzonej Wpłacie (WO-11-2).

### SG-09 Na Liście Gry, BLIK: Potwierdzona
**Kto:** Gracz. **WO:** WO-11-1, WO-12-8.

Jak SG-06, ale status „Potwierdzona”; bez „BLIK wysłany” i bez zmiany sposobu płatności.

### SG-10 Na Liście Gry, gotówka
**Kto:** Gracz. **WO:** WO-12-6, WO-12-7.

Jak SG-06, ale **widzi** sposób płatności „gotówka” i informację, że rozliczy się z Organizatorem na miejscu; status zostaje „Do zapłaty” do końca Gry; bez danych do przelewu. **Robi:** bez „BLIK wysłany”; zmiana na BLIK (na tych samych warunkach co w SG-06) – wtedy pojawiają się dane do przelewu.

### SG-11 Na Liście rezerwowej
**Kto:** Gracz. **WO:** WO-26-2, WO-16-9, WO-12-2, WO-20-1, WO-20-2.

Jak SG-01, ale **widzi** imiona Graczy z Listy rezerwowej i ich kolejność, swoje miejsce w kolejce; z Listy Gry tylko liczbę zapisanych; bez statusu Wpłaty i danych do przelewu. **Robi:** Wypisz się z Listy rezerwowej; Zgłoś Gracza obok Zgłoś Grę.

**Uwagi:** wypisanie z rezerwy zawsze bez kosztów (WO-20-3, decyzja 18) – prostszy komunikat. Po awansie Gracz przechodzi do SG-06 i dostaje e-mail (HU-21).

### SG-12 Wypisany
**Kto:** Gracz. **WO:** WO-26-5, WO-19-5, WO-27-7.

Jak SG-01 albo SG-02, ale **widzi** informację, że się wypisał; status swojej Wpłaty, jeśli była potwierdzona („Do zwrotu” po wypisaniu w Okresie zwrotu, inaczej „Potwierdzona”). **Robi:** może zapisać się ponownie.

**Uwagi:** przy płatności poza serwisem „Do zwrotu” jest statusem końcowym („Zwrócona” tylko online). Otwarte: co z Wpłatą przy ponownym zapisie (decyzja 89 – ustalić przed płatnością online).

### SG-13 Usunięty przez Organizatora
**Kto:** Gracz. **WO:** WO-06-7, WO-06-4, WO-26-5, WO-27-6.

Jak SG-01 albo SG-02, ale **widzi** informację, że Organizator usunął go z tej Gry, z powodem (jeśli podany); status Wpłaty „Do zwrotu”, jeśli była potwierdzona. **Robi:** bez Zapisz się i bez zapisu na Listę rezerwową.

**Uwagi:** powód usunięcia widać na Stronie Gry i w e-mailu (WO-22-2).

### SG-14 Gra odwołana
**Kto:** każdy z linkiem. **WO:** WO-04-6, WO-04-3, WO-04-11, WO-27-5.

Jak SG-01, ale **widzi** informację, że Gra została odwołana, z powodem (jeśli podany); zapisany Gracz – swój status Wpłaty („Do zwrotu” przy potwierdzonym BLIK-u, „Do zapłaty” przy gotówce). **Robi:** bez zapisu, wypisania i udostępniania.

### SG-15 Gra rozpoczęta lub zakończona (osoba niezapisana)
**Kto:** osoba niezapisana z linkiem. **WO:** brak (propozycja).

Jak SG-01, ale **widzi** tylko informacje o Grze, Organizatora i oznaczenie „rozpoczęta” albo „zakończona” (decyzja 155); bez Ceny, liczby zapisanych i Informacji dodatkowych. **Robi:** bez zapisu.

**Uwagi:** zapisany Gracz po rozpoczęciu widzi swój wariant (SG-06…SG-11) z oznaczeniem „rozpoczęta”/„zakończona”, bez Wypisz się; przy BLIK-u może nadal zaznaczyć „BLIK wysłany” (WO-11-5). „Zakończona” nie przesądza, że Gra się odbyła (decyzja 155).

### SG-16 Otwarta w przeglądarce Messengera / Facebooka
**Kto:** każdy z linkiem. **WO:** WO-05-7.

Jak odpowiedni wariant w zwykłej przeglądarce, ale bez logowania przez Google (Google blokuje przeglądarki wbudowane). **Robi:** zapis i logowanie kodem z e-maila.

**Uwagi:** przeglądarka Messengera nie dzieli sesji ze zwykłą – Gracz może musieć wpisać kod drugi raz.

---

## Dodaj Grę

Kroki 1–5 są dostępne bez Konta; Konto powstaje dopiero przy Utwórz Grę. Bez zapisywania szkicu w MVP.

### DG-01 Krok 1: Gdzie, kiedy i dla kogo
**Kto:** Organizator (także bez Konta). **WO:** WO-01-1, WO-01-2, WO-01-6, WO-03-1, WO-03-2, WO-03-7, WO-03-9, HU-01 (decyzje 33, 141, 145, 155).

**Widzi:** pasek postępu (krok 1 z 5); Obiekt sportowy (wyszukiwanie w bazie albo własny adres), datę, godzinę rozpoczęcia i zakończenia, poziom (nazwa opisowa, np. Średniozaawansowany, a pod nią mniejszą czcionką oznaczenie z grup na Facebooku, np. B), Rodzaj składu (mieszany, damski, męski); przycisk Seria Gier, który rozwija panel: dni tygodnia do wyboru, jak w budziku (decyzja 172), wyprzedzenie (domyślnie 1 tydzień), dzień zakończenia (opcjonalnie), e-mail o każdej nowej Grze (domyślnie wyłączony); widoczność publiczna (domyślnie) albo prywatna. **Robi:** wypełnia pola, ustawia Serię Gier, Dalej.

**Uwagi:**
- W panelu Serii napisać, że ustawień aktywnej Serii nie da się zmienić (decyzja 128).
- Lista poziomów z hi-fi jest ostateczna; można zaznaczyć kilka (decyzja 170).
- Widoczność ma priorytet średni, jak Katalog Gier – w MVP pomijamy (decyzja 171).
- Przy darmowym geokodowaniu bez podpowiadania adresu w trakcie pisania (zasady OpenStreetMap).

### DG-02 Krok 2: Miejsca i koszty
**Kto:** Organizator (także bez Konta). **WO:** WO-01-3, WO-01-11, WO-01-12, HU-01 (decyzje 152, 161, 179).

**Widzi:** koszt wynajmu obiektu, limit miejsc, przełącznik „Też gram” (Organizator zajmuje jedno miejsce bez Wpłaty i dzieli koszt), Cenę dla posiadaczy karty Multisport (opcjonalnie); zawsze podgląd Ceny dla Gracza liczony na bieżąco (koszt podzielony przez limit miejsc). **Robi:** wpisuje kwoty i liczby, Wstecz, Dalej.

**Uwagi:** minimum Graczy (decyzja 179) i informacja o prowizji operatora płatności dotyczą tylko płatności online – w MVP pomijamy. Gra na ustawienia (Pozycje) – druga iteracja (decyzja 159).

### DG-03 Krok 3: Płatność i zasady – poza serwisem
**Kto:** Organizator (także bez Konta). **WO:** WO-01-10, WO-01-7.

**Widzi:** u góry przełącznik trybu płatności (poza serwisem / online); dane do przelewu (numer do BLIK-a), przełącznik „Dopuszczam gotówkę na miejscu”, Okres zwrotu (24 h, 12 h, 6 h, 3 h przed Grą albo do rozpoczęcia; domyślnie 3 h). **Robi:** wypełnia pola, Wstecz, Dalej.

**Uwagi:** w MVP tylko płatność poza serwisem – przełącznik trybu ukryty albo z nieaktywnym „online”. Bez Terminu wpłaty (decyzja 151).

### DG-04 Krok 3: Płatność online (poza MVP)
**WO:** WO-09-1, WO-10-4. Minimum Graczy (opcjonalnie) jest we wzorcu tutaj, a nie w kroku 2, bo działa tylko przy płatności online (propozycja, do potwierdzenia). Płatność online jako sugerowana; zamiast danych do przelewu i gotówki – warunki Wypłaty (24 h po rozpoczęciu Gry, najpóźniej 48 h). Rachunek do Wypłat podłącza się w formularzu Stripe osadzonym w TeamUp (kolejność: Konto → Rachunek do Wypłat → płatność online).

### DG-05 Krok 3 online: brak Konta albo Rachunku do Wypłat (poza MVP)
**WO:** WO-01-8, WO-01-9, WO-10-1, WO-10-2. Informacja, że płatność online wymaga Konta i Rachunku do Wypłat; bez Konta najpierw imię, e-mail i kod (komponent jak w DG-09), potem formularz Stripe w panelu.

### DG-06 Krok 3 online: Rachunek w trakcie weryfikacji (poza MVP)
**WO:** WO-10-3. Płatność online nieaktywna do końca weryfikacji; Organizator tworzy tę Grę z płatnością poza serwisem.

### DG-07 Krok 4: Informacje dodatkowe
**Kto:** Organizator (także bez Konta). **WO:** HU-01, HU-02 (decyzja 28).

**Widzi:** pola dojazd, parking, wejście na obiekt, sektor boiska, opis (wszystkie opcjonalne); informację, że tylko te dane można zmienić po utworzeniu Gry. **Robi:** wypełnia pola albo Pomiń, Wstecz, Dalej.

### DG-08 Krok 5: Podsumowanie
**Kto:** Organizator (także bez Konta). **WO:** WO-01-5 (decyzja 49).

**Widzi:** podgląd Strony Gry tak, jak zobaczą ją Gracze, z pełną Ceną (z Ceną dla posiadaczy karty Multisport, jeśli ustawiona); ostrzeżenie, że danych obowiązkowych nie da się zmienić po utworzeniu. **Robi:** Edytuj przy każdej sekcji (powrót do kroku), Utwórz Grę.

### DG-09 Krok 5: założenie Konta przy Utwórz Grę
**Kto:** osoba bez Konta. **WO:** WO-01-8.

Jak DG-08, ale po Utwórz Grę **widzi** pola imię i e-mail, potem pole na kod z e-maila (jak przy zapisie Gracza); dane Gry zostają zachowane. **Robi:** zakłada Konto albo loguje się; Gra powstaje po potwierdzeniu kodu.

### DG-10 Gra utworzona: link i treść posta
**Kto:** Organizator. **WO:** WO-05-1, WO-01-1, WO-01-12.

**Widzi:** potwierdzenie utworzenia Gry, link do Gry, gotową treść posta (poziom, termin, Obiekt sportowy, Cena, wolne miejsca, link; Cena z kartą Multisport, jeśli ustawiona). **Robi:** Kopiuj link, Kopiuj treść posta, przejście do Strony Gry.

**Uwagi:** jeden z trzech momentów „wow” – tu wolno więcej (design-system.md, Charakter).

### DG-11 Blokada tworzenia Gier
**Kto:** Organizator z blokadą. **WO:** WO-34-4, WO-34-3.

Zamiast kroku 1 informacja o blokadzie (do kiedy, jeśli czasowa) i adres e-mail do odwołania. **Robi:** wychodzi.

### DG-12 Okno: porzucenie formularza
**Kto:** Organizator (także bez Konta). **WO:** brak (propozycja).

Okno nad bieżącym krokiem z ostrzeżeniem, że wpisane dane przepadną. **Robi:** Zostań albo Wyjdź.

---

## Moje Gry

### MG-01 Gram: nadchodzące i minione
**Kto:** Gracz. **WO:** WO-27-1 … WO-27-9.

**Widzi:** u góry przełącznik Gram / Organizuję (komponent Segmented); liczbę Gier, w których wziął udział; nadchodzące Gry: termin, Obiekt sportowy, Lista Gry albo Lista rezerwowa (z miejscem w kolejce), status Wpłaty i sposób płatności; pod nimi minione Gry: termin, Obiekt sportowy, kwota ostatecznie zapłacona, imiona Graczy z Listy Gry; oznaczenia Gier odwołanych, wypisanych, usuniętych i bez awansu. **Robi:** przełącza na Organizuję, wchodzi w Grę.

**Uwagi:** oznaczenia Gier to warianty karty Gry, nie osobne ekrany.

### MG-02 Gram: brak Gier
**Kto:** Gracz bez żadnego Zapisu. **WO:** brak (propozycja).

Zamiast listy informacja, że nie ma jeszcze Gier i że do Gry dołącza się z linku od Organizatora. **Robi:** przełącza na Organizuję.

### MG-03 Organizuję: widok Gier
**Kto:** Organizator. **WO:** WO-28-1, WO-28-2, WO-28-3.

**Widzi:** przełącznik Gram / Organizuję (aktywne Organizuję); przełącznik widoków Gry / Serie Gier; przycisk Dodaj Grę; nadchodzące Gry, a pod nimi historię wszystkich Gier od najnowszej: termin, Obiekt sportowy, liczba zapisanych i limit miejsc, oznaczenie: zaplanowana, rozpoczęta, zakończona albo odwołana (decyzja 155). **Robi:** wchodzi w Grę (panel Gry Organizatora, OG-01), Dodaj Grę, przełącza na Serie Gier albo Gram.

**Uwagi:** dwa poziomy przełączników – sprawdzić, czy nie mylą.

### MG-04 Organizuję: brak Gier
**Kto:** osoba, która nie prowadzi żadnej Gry. **WO:** WO-28-8.

Zamiast listy informacja, że nie prowadzi jeszcze żadnej Gry, i wyraźny przycisk Dodaj Grę.

### MG-05 Organizuję: widok Serii Gier
**Kto:** Organizator. **WO:** WO-28-5, WO-28-7, WO-03-6.

Zamiast Gier lista Serii: częstotliwość, Obiekt sportowy, data następnej Gry, oznaczenie aktywna albo wyłączona; przy aktywnej Serii przycisk Wyłącz (otwiera MG-07). **Robi:** wchodzi w szczegóły Serii, wyłącza Serię, przełącza na Gry.

### MG-06 Seria Gier: szczegóły
**Kto:** Organizator. **WO:** WO-28-6, WO-28-7, WO-03-5, WO-03-8.

**Widzi:** ustawienia Serii (częstotliwość, wyprzedzenie, dzień zakończenia, e-maile o nowych Grach) z informacją, że nie da się ich zmienić; listę Gier z Serii z terminem i liczbą zapisanych; Wyłącz Serię (przy aktywnej). **Robi:** wchodzi w Grę z Serii, wyłącza Serię, wraca.

**Uwagi:** wyłączona Seria – bez przycisku Wyłącz, z informacją, że nową Serię można włączyć z dowolnej Gry (decyzja 128).

### MG-07 Okno: wyłączenie Serii Gier
**Kto:** Organizator. **WO:** WO-03-5.

Okno: „Czy na pewno chcesz wyłączyć Serię?”, informacja, że nie da się tego cofnąć, utworzone Gry zostają i nie są odwoływane, a kolejne nie powstaną. **Robi:** Wyłącz Serię albo Anuluj.

**Uwagi:** zasada gestów – suwak dla działań odwracalnych, ale wymagających uwagi (potwierdzenie Wpłaty, decyzja 117); okno z informacją o braku cofnięcia dla nieodwracalnych. Ten sam wzorzec okna: odwołanie Gry (HU-04), usunięcie Gracza (HU-06).

### MG-08 Moje Gry: niezalogowany
**Kto:** osoba niezalogowana. **WO:** decyzja 7.

Informacja, że Moje Gry są dostępne po zalogowaniu, i przycisk Zaloguj się.

---

## Panel Gry Organizatora

### OG-01 Panel Gry Organizatora
**Kto:** Organizator. **Status:** Hi-fi, w MVP, w dwóch etapach.
**Etap 1 (Sprint 1, gotowy):** podgląd list i Wpłat, potwierdzanie Wpłaty i jego cofnięcie, „Udostępnij Grę”.
**Etap 2 (Sprint 2):** „Przelew nie doszedł”, usunięcie Gracza, odwołanie Gry, Seria Gier.
**Historie (priorytet wysoki):** HU-03, HU-04, HU-05, HU-06, HU-08, HU-11, HU-28.
**WO:** WO-28-4, WO-08-1 … WO-08-4, WO-11-1 … WO-11-8, WO-06-1, WO-06-2, WO-06-9, WO-06-10, WO-04-2, WO-04-3, WO-04-7, WO-04-9 … WO-04-11, WO-05-2, WO-03-1, WO-03-5, WO-19-1.

**Widzi:**
- termin, Obiekt sportowy, stan Gry, liczbę zapisanych i limit miejsc;
- Graczy z Listy Gry: imię, sposób płatności i status Wpłaty (HU-08); gotówka ma status „Do zapłaty”, bo rozlicza się na miejscu;
- przy każdym Graczu kwotę: stałą Cenę, z kartą Multisport Cenę dla posiadaczy karty (decyzja 179);
- Graczy z Listy rezerwowej, bez opcji usunięcia (WO-28-4, WO-06-9);
- wypisanych i usuniętych ze statusem Wpłaty, bo od niego zależy, komu oddać pieniądze („Do zwrotu”).

**Robi:**
- potwierdza Wpłatę suwakiem albo oznacza ją jako „Niepotwierdzona”, może to cofnąć (HU-11); także bez „BLIK wysłany” od Gracza i po rozpoczęciu Gry;
- usuwa Gracza z Listy Gry, z powodem albo bez, tylko do rozpoczęcia Gry (HU-06);
- odwołuje Grę, z powodem albo bez, tylko do rozpoczęcia; najpierw rozstrzyga Wpłaty „Czeka na potwierdzenie”, a potem widzi, komu oddać pieniądze (HU-04);
- kopiuje link i treść posta z aktualną liczbą wolnych miejsc (HU-05); nie przy odwołanej Grze;
- włącza Serię Gier dla tej Gry albo ją wyłącza (HU-03).

**Uwagi:**
- Ten sam adres co Strona Gry (`/gra/[id]`): Organizator widzi panel, a Gracz swój widok (Rayan, 28.12). Wejście z MG-03 albo z linku.
- Pliki: `panel-organizatora_01` przed Grą, `_02` arkusz Gracza z suwakiem, `_03` Wpłata potwierdzona i Cofnij, `_04` usunięcie Gracza, `_05` i `_06` odwołanie Gry, `_08` Gra rozpoczęta, `_09` Gra odwołana, `_14` pełna Gra z Listą rezerwową i Serią Gier, `_15` arkusz „Udostępnij Grę”. Poza MVP: `_07` edycja Informacji dodatkowych, `_10` – `_13` płatność online.
- Układ całości według `_14`: Lista rezerwowa pod Listą Gry, Seria Gier nad „Odwołaj Grę”, wśród liczników Wpłat także „Do zapłaty BLIK-iem”. Wyłączania Serii Gier wzorce jeszcze nie pokazują.
- Potwierdzenia według zasady gestów z MG-07: suwak dla Wpłaty, okno dla usunięcia Gracza i odwołania Gry.
- Poza MVP (priorytet średni): edycja Informacji dodatkowych (HU-02), wiadomości o niepełnym składzie (HU-07), Wypłata (HU-09), zmiana Gry na publiczną (WO-28-9).

---

## Logowanie

Wejścia: Moje Gry, Zgłoszenie, krok 3 online w Dodaj Grę. Hasło to druga iteracja (decyzja 7) – w MVP zawsze kod.

**Wygląd (LG-01–LG-03):** jak arkusz z SG-03 i SG-04: wysoka piłka, szklana karta z tytułem i X, przycisk główny na piłce pod kartą. To jednak zwykła strona `/logowanie`, a nie okno dialogowe; X wraca tam, skąd osoba przyszła. Między krokami karta stoi w miejscu, zmienia się tylko jej treść. Osobnych hi-fi nie ma.

### LG-01 Podanie e-maila
**Kto:** osoba niezalogowana. **WO:** decyzja 7.

Tytuł „Zaloguj się”, pole E-mail, Wyślij kod. Zaloguj przez Google wchodzi po MVP (decyzja 176).

### LG-02 Kod z e-maila
**Kto:** osoba niezalogowana. **WO:** decyzja 7.

Tytuł „Wpisz kod z e-maila”, informacja, na jaki adres wysłano kod, pole na 6-cyfrowy kod, Wyślij kod ponownie, Zmień e-mail, Potwierdź. Po zalogowaniu powrót tam, skąd przyszedł. Błędny albo wygasły kod to stan pola. Kod wysyła się sam po szóstej cyfrze (także po wklejeniu i podpowiedzi z klawiatury), a „Potwierdź” zostaje. Po błędzie kod zostaje w polu; odrzucony kod wysyła się ponownie dopiero po zmianie cyfr. „Wyślij kod ponownie” działa po 30 s, tak samo w SG-04. Odświeżenie strony wraca do tego kroku (do godziny). Po dobrym kodzie krok zostaje na ekranie z przyciskiem „Loguję…”, aż pojawi się imię (LG-03) albo strona, na którą osoba wraca.

### LG-03 E-mail bez Konta: założenie Konta
**Kto:** osoba bez Konta. **WO:** decyzje 3, 7.

Po poprawnym kodzie tytuł „Jak masz na imię?”, pole Imię (jedyne brakujące dane Konta) i Załóż Konto; Konto powstaje i osoba wraca tam, skąd przyszła.

**Uwagi:** ekran po podaniu e-maila jest zawsze taki sam („Wysłaliśmy kod”), żeby nie zdradzać, czy adres ma Konto; o imię pytamy dopiero po kodzie.
