# TeamUp – design system (v2)

Źródło: artefakt „TeamUp – design system v2” (stan 16.12.2026). Tokeny w kodzie: `src/app/globals.css`.
Wzorce ekranów: `docs/ekrany.md` i pliki HTML w `docs/ekrany/`.
**Motyw na start MVP: ciemny** (`<html data-theme="dark">`). Jasny jest gotowy w tokenach na później.

## Charakter

Prosto, luźno, społecznościowo i sportowo – nie korporacyjnie i nie technicznie. Aplikacja ma wyglądać jak ekipa z hali, a nie jak bank.
Efekt „wow” jest tylko w trzech miejscach: baner z wielką godziną, piłka na dole ekranu, ekran „Gra utworzona”. Reszta jest spokojna.

## Język interfejsu

- **Terminy z wielkiej**, jak w dokumentacji: Gra, Gracz, Organizator, Lista rezerwowa, Konto, Seria Gier, Okres zwrotu.
- **Bez rodzaju gramatycznego**: „BLIK wysłany” zamiast „Wysłałem”, „Nie jesteś już na liście gry” zamiast „Wypisałeś się”.
- **Krótko**: rzeczy oczywiste wylatują, szczegóły chowamy pod „i”. Zasady jedną linią z kropką środkową: „BLIK albo gotówka · zwrot do 3 h przed Grą”.
- **Liczby**: kwoty z groszami i spacją „50,00 zł”, daty „15.12, 16:30”, godzina „19:30”.
- **Etykiety bloków małymi literami** („informacje dodatkowe”, „twoja wpłata”), nagłówki sekcji zdaniowo („Lista gry”).
- Przycisk główny: czasownik od pierwszego słowa („Zapisz się”, „Dalej”, „Utwórz Grę”).

## Kolor – role

| Rola | Tokeny | Gdzie |
|---|---|---|
| Grafit (podstawa) | `bg`, `surface-card`, `surface-field`, `hairline`, `group-border` | tło, karty, pola, przegródki |
| Tekst | `text`, `text-secondary`, `text-muted` | treść, opisy, etykiety i helpery |
| Teal z logo | `banner-top/mid/bottom`, `teal`, `selected-top/bottom`, `slot-empty` | baner Gry; wszystko „włączone” i „gotowe” (przełączniki, checkboxy, pasek postępu, „Potwierdzona”); wybrana opcja |
| Koral z logo | `accent` (liczby ≥ 24 px, ikony), `accent-text` (tekst) | liczba zajętych miejsc, numer w kolejce, bieżący krok, problemy (Niepotwierdzona, usunięcie, odwołanie). **Nigdy dla przełączników** |
| Kreda | `primary-top/mid/end`, `on-primary` | tylko przycisk główny |
| Szkło | `glass-bar`, `glass-card`, `glass-fill`, `overlay` | pasek u góry, karta arkusza, przyciski na banerze i piłce, przyciemnienie pod arkuszem |

Gradienty są tylko trzy: baner (`bg-banner`), przycisk główny (`bg-primary`), wybrana opcja (`bg-selected`). Formularze są płaskie.

## Typografia

| Font | Zmienna next/font | Użycie |
|---|---|---|
| Onest (500, 700) | `--font-onest` | tylko duże nagłówki od 24 px (`type-title`, `type-state`) i logotyp (`type-logo`) |
| Instrument Sans (400–700) | `--font-instrument-sans` | cała reszta: nagłówki sekcji, etykiety, tekst, liczby |
| Soniano Sans Unicode | `--font-soniano` | tylko zegar i liczniki (`type-clock-xl`, `type-clock-lg`, `type-counter`) |

Style tekstu to klasy `type-*` w `globals.css` (font + rozmiar + interlinia + grubość w jednej klasie):
`type-clock-xl` 80, `type-clock-lg` 64, `type-counter` 24, `type-title` 28/500, `type-state` 24/500, `type-logo` 20/700,
`type-section` 22/600, `type-price` 28/600, `type-value` 16/600, `type-notice` 17/600, `type-body` 16, `type-body-sm` 15, `type-secondary` 14,
`type-label` 13/500, `type-helper` 13, `type-button` 17/700, `type-button-sm` 16/600. Liczby w tekście: `tabular-nums`.

Hierarchia Strony Gry: godzina (`type-clock-xl`) → cena (`type-price`) → wartości (`type-value`) → reszta.

Podłączenie fontów w `src/app/layout.tsx` (polskie znaki wymagają `latin-ext`):

```tsx
import { Onest, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";

const onest = Onest({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--font-onest" });
const instrumentSans = Instrument_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-instrument-sans" });
const soniano = localFont({ src: "./fonts/SonianoSansUnicode-Regular.woff2", weight: "400", variable: "--font-soniano" });

// <html lang="pl" data-theme="dark" className={`${onest.variable} ${instrumentSans.variable} ${soniano.variable}`}>
```

## Układ

- Projekt na 390 px, margines ekranu 16 px (`px-4`) z obu stron. Na szerszych ekranach treść wyśrodkowana w kolumnie ok. 390–430 px.
- **Szklany pasek** (`h-topbar-h`) przyklejony u góry; baner wchodzi pod niego (`pt-banner-pad-top`, pasek ma `-mb-topbar-h`).
- **Bloki Strony Gry** oddzielone przegródką `border-hairline`, padding `pt-block-top pb-block-bottom`. Kolejność: poziom i skład → cena → Lista gry → informacje dodatkowe → Organizator i „Zgłoś Grę”. Zapisany Gracz ma na górze „twoja wpłata” zamiast ceny.
- **Formularze Dodaj Grę** bez przegródek, sekcje co 20 px (`py-5`).
- **Piłka** (`h-ball-zone`) na dole: przyklejona, gdy niesie główne działanie; bez działania stoi na końcu strony.
- **Arkusz** zamiast nowego ekranu dla krótkich kroków w środku ścieżki (imię i e-mail, kod).

## Kształty

- Przyciski: **zawsze pigułki** (`rounded-pill`).
- Pola, kafelki, segmenty: `rounded-md` (12). Karty i grupy: `rounded-lg` (16). Arkusz: `rounded-xl` (20). Chip na banerze: `rounded-sm` (8).
- Kółka: miejsca na liście 24 px, kolejka rezerwy 28 px, awatary 34 px, ikony stanów 40 px.

## Ikony

Tabler (pakiet `@tabler/icons-react`), obrys 2 px, `currentColor`, rozmiary: 16 w tekście, 18 w wierszach, 22 w pasku i na piłce.
Ikona-przycisk zawsze z `aria-label`; ikona dekoracyjna z `aria-hidden`.

## Dostępność

- Tekst ≥ 4,5:1 w obu motywach. Cel dotyku ≥ 44 px (`min-h-touch-min`). Fokus: 2 px `focus`, odstęp 2 px (ustawione globalnie).
- Liczba wolnych miejsc zawsze stoi też tekstem (kółka same nie wystarczą). Pola mają etykiety nad sobą.
- `prefers-reduced-motion`: bez animacji i przejść (ustawione globalnie).
- Jasny motyw (na później): `accent` i `teal` tylko na liczby od 24 px i ikony.

## Komponenty

Wszystkie w `src/components/ui/`. Wzorce w hi-fi HTML; poniżej zasady, które nie wynikają z samego wyglądu.

- **Button** – zawsze pigułka. Warianty:
  - *główny*: jeden na ekran, na piłce; `bg-primary`, tekst `on-primary`, `shadow-primary`, krawędź 1,8 px od bieli do `accent`; wyłączony: tło szkła, tekst `text-muted`, bez cienia;
  - *szklane kółko* 54×54 obok głównego na piłce (wstecz w Dodaj Grę);
  - *tonalny* (`surface-field`, wys. 52): „Kopiuj link”, „Kopiuj post”;
  - *outline* (`border-hairline`, wys. 52): działanie z konsekwencją, nisko na stronie („Wypisz się”) z helperem o skutkach;
  - *mały wybrany* (`bg-selected`, wys. 40): „Podłącz”;
  - *link*: podkreślony 15/600 („Zapłacę gotówką na miejscu”);
  - *cichy*: `text-muted` z ikoną („Zgłoś Grę”, „Zgłoś Gracza”).
- **Ball** – strefa piłki 108 px; obraz 390×140 przesunięty 32 px w dół, przyciski 16 px od dołu i boków. Grafika per motyw z `public/grafika/` – nie przemalowywać CSS-em.
- **TopBar** – szklany pasek 60 px: wstecz, logotyp „teamup” (`type-logo`, małe litery), po prawej działanie strony (udostępnij, zamknij); `bg-glass-bar backdrop-blur-bar`. W Dodaj Grę pod logo pasek postępu: 5 odcinków 3 px, zrobione `teal`. Na odwołanej i zakończonej Grze bez „Udostępnij”.
- **GameBanner** – `bg-banner`, data `on-banner-muted`, godzina `type-clock-xl`, pod nią „do 21:00” (16 px, `on-banner-muted`, ujemny margines, bo cyfry Soniano mają zapas pod spodem), miejsce 20 px niżej, „prowadź” jako szklana pigułka ze strzałką w `accent`. Odwołana: chip „Odwołana”, godziny przekreślone i przygaszone do 55%, bez „prowadź”. Rozpoczęta / zakończona: chip ze stanem, bez „prowadź”.
- **PriceBlock** – kwota `type-price` + „za osobę”; ramka `surface-field rounded-lg` z wierszami 44 px (ikona 18, tekst 15 `text-secondary`, kreska `hairline`): karta Multisport (gdy ustawiona) → sposoby płatności → Okres zwrotu.
- **PlayerList** – nagłówek „Lista gry” (`type-section`) + licznik `type-counter` (zajęte `accent`, „/12” `text-muted`); kółka 24 px równo na szerokość: zajęte `surface-field` z ikoną osoby, wolne przerywane `slot-empty`, „w trakcie zapisu” obrys `accent` z klepsydrą, własne „Ty” w `banner-bottom` na początku, a pod kółkami „Wyróżnione kółko to Ty.” (czytnik ekranu: „w tym Twoje” w opisie kółek). Rezerwa jako kolejka pod kółkami (numerowane 28 px, „Ty” w `banner-bottom`, przy pełnej Grze przerywane „+”). Pod spodem liczba słowami (`type-value`). Osoba niezapisana widzi same kółka.
- **RosterList** – Lista Gry z imionami dla Gracza z tej listy: ten sam nagłówek i licznik, wiersz min. 48 px: awatar 34 px z inicjałem (własny `bg-banner`, imię „Ty” 600), imię, po prawej StatusChip. Długie imię łamie się na kolejne linie, lista się nie zwija. Organizator pierwszy, z podpisem „organizator” zamiast statusu. Przy Wpłacie 0 zł zamiast StatusChip jest tekst `text-secondary` bez ikony: przy „Ty” „za darmo”, przy innych „karta Multisport”, a gdy cała Gra jest za darmo, przy innych nic.
- **StatusChip** – kolor niesie ikona, tekst zawsze `text-secondary`: Potwierdzona (ptaszek, `teal`), Do zapłaty (monety bez znaku waluty, `IconCoins`, `text-muted`), Czeka na potwierdzenie (klepsydra, `text-muted`), Niepotwierdzona („i”, `accent`), Do zwrotu (strzałka cofnij, `text-muted`).
- **PaymentSteps** – pionowe kroki: zrobione (pełne `teal` z ptaszkiem), bieżący (obrys i kropka `accent`), czeka (obrys `text-secondary` z klepsydrą), do zrobienia (obrys `hairline`); łącznik 2 px. W bloku „twoja wpłata”: etykieta + StatusChip, tytuł stanu `type-state`, pod krokami dane do BLIK-a w karcie z „Kopiuj”.
- **Notice** – jeden komunikat stanu na ekran, pod banerem: ikona w kółku 40 px (`surface-field`; neutralna `text-muted`, problem `accent`), tytuł 17/600 (`type-notice`) bezosobowo („Czas minął, miejsce zwolniliśmy”), treść `type-secondary text-text-secondary`; powód od Organizatora w „…”.
- **TextField** – etykieta 15/600 8 px nad polem („(opcjonalnie)” w `text-muted`), pole 52 px `surface-field rounded-md`, tekst 16 px, helper 13 px `text-muted` 8 px pod polem. Błąd walidacji to wariant pola: obrys `accent`, zamiast helpera treść błędu w `accent-text` z ikoną. Kod z e-maila to osobny komponent `CodeField`: 6 kratek 48×60 (węższe na 320 px), cyfry 24/600, bieżąca kratka obrys 2 px `accent`. W kodzie: jedno przezroczyste pole nad kratkami, żeby działało wklejanie i podpowiedź kodu z telefonu.
- **Segmented** – wybór 2–3 opcji: kontener `surface-field border-hairline rounded-md p-1`; wybrana `bg-selected` + `on-banner` 600; reszta przezroczysta `text-secondary`. Etykiety 1–2 słowa. W kodzie: `<fieldset>` z `<legend>` i zwykłymi polami `<input type="radio">`; strzałki i jeden wybór obsługuje przeglądarka.
- **Switch / Checkbox** – włączone zawsze `teal`, nigdy koral. Przełącznik 52×32 (wyłączony `surface-field` z kropką `text-muted`); wiersz: tytuł `type-value`, opis `type-secondary`, przełącznik po prawej. Checkbox 24 px, promień 6 px. W kodzie: zwykły `<input type="checkbox">`, przełącznik dodatkowo z `role="switch"`. Klikalny jest cały wiersz, wysoki na min. 44 px.
- **SlideToConfirm** – „Przesuń, aby potwierdzić”: w wierszu tor 48 px `surface-field` z obrysem `hairline` i kółko 40 px, w arkuszu tor 56 px `bg-glass-fill` i kółko 48 px; kółko `bg-selected`. Próg 90% drogi, wcześniej puszczone wraca. Rusza się tylko za kółko; cały tor ma `touch-pan-y`, więc ruch w pionie przewija stronę, a ruch w bok nie jest gestem „wstecz”. Klawiatura i czytnik ekranu: prawdziwy `<input type="range">`, cztery naciśnięcia strzałki.
- **Komunikat z „Cofnij”** – pod górnym paskiem, `surface-field` 97%, `rounded-lg`, ikona 20 px (`teal`, przy problemie `accent`), po prawej „Cofnij” w `accent-text`. `role="status"`, znika po 10 s, ale nie wtedy, gdy ma fokus. Udana zmiana innej Wpłaty zastępuje poprzedni komunikat, ale błąd zostaje obok niej. Gdy zmiana była z arkusza, arkusz zostaje przy błędzie otwarty i też go pokazuje. W kodzie: `src/components/organizer/payment-feedback.tsx`.
- **Sheet** – arkusz na ważną sprawę w środku ścieżki: strona pod spodem `bg-overlay` + rozmycie 6 px; wysoka piłka `pilka-arkusz-*.svg`; karta `bg-glass-card backdrop-blur-sheet rounded-xl shadow-sheet`, nagłówek `type-section` z X (zamknij = wstecz); przycisk główny na piłce pod kartą. W kodzie sam wygląd jest w `sheet-surface.tsx`; używają go okno `Sheet` i strona `/logowanie`. Okno z wynikiem albo pytaniem ma nad tytułem ikonę w kółku (`icon`, wzór: `moje-gry_07_wylaczenie-serii.html`): kółko 48 px, ikona 22 px, X w tym samym rzędzie, tytuł 14 px pod kółkiem. Trzy tony: `done` (udało się: `teal` z ikoną `on-banner`), `neutral` (informacja: `surface-field` z ikoną `text-muted`), `problem` (nie udało się: `accent` 14% z ikoną `accent`). Formularz, kod z e-maila i `/logowanie` są bez ikony. Gdy treść ma kilka kroków (SG-03 → SG-04), jedno `SheetWindow` zostaje otwarte, a zmienia się tylko `SheetStep` w środku. Grafika piłki ma 560 px przy szerokości 390; niżej jest okrąg w `ball-base` (kolor jej dolnej części). Gdy karta się przewija, jej dół zanika na 40 px (`scroll-fade.tsx`). Okno wyjeżdża z dołu i zjeżdża (300 ms, sam `transform`: `animate-sheet-in`, `animate-sheet-out`); zmiana kroku i strona `/logowanie` bez animacji.

### shadcn/ui

Elementy z trudną dostępnością (okno dialogowe, arkusz, lista rozwijana, podpowiedź „i”) budujemy na komponentach shadcn/ui (oparte na Radix), a wygląd bierzemy z tego dokumentu. Przełącznik, checkbox i grupa radiowa to zwykłe pola HTML: przeglądarka sama daje im klawiaturę i role, a formularz działa bez kodu w przeglądarce.

- **Nie uruchamiaj konfiguracji motywu shadcn, która nadpisuje `globals.css`.** Tokeny TeamUp już tam są.
- Po `npx shadcn add <komponent>` zamień w skopiowanym kodzie klasy kolorów shadcn (`bg-background`, `bg-primary`, `text-primary-foreground`, `bg-accent`, `ring-ring`, `border-input`…) na tokeny TeamUp. Uwaga: w shadcn `accent` to tło najechania, a u nas `accent` to koral – nie mieszać.
- Domyślna paleta Tailwinda jest wyłączona (`bg-white`, `text-gray-500` itp. nic nie robią) – to celowe.

## Grafika

Pliki piłki pobierz z artefaktu design systemu (grupa „Grafika”) do `public/grafika/`:
`pilka-ciemna.svg` (390×140), `pilka-arkusz-ciemna.svg` (390×560); jasne wersje na później.
Logo w aplikacji to na razie sam logotyp „teamup” (`type-logo`).

## Hex → token (motyw ciemny)

Pliki hi-fi w `docs/ekrany/` mają kolory wpisane na sztywno. Przy implementacji zamieniaj je tak:

| Hex w hi-fi | Token | Hex w hi-fi | Token |
|---|---|---|---|
| `#0B0E10` | `bg` | `#F2647F` | `accent` |
| `#171C20` | `surface-card` | `#FF7896` | `accent-text` |
| `#1D2328` | `surface-field` / `field-border` | `#2A9394` | `teal` |
| `#2C3338` | `hairline` | `#23797A` → `#1E6869` | `bg-selected` |
| `#3A444B` | `group-border` | `#3E7E80` | `slot-empty` |
| `#F3F4F4` | `text` | `#F4F8F5` → `#EDF3EF` → `#F6E3E8` | `bg-primary` |
| `#C6CCD0` | `text-secondary` | `#1E2428` | `on-primary` |
| `#A0A8AE` | `text-muted` | `rgba(23,28,32,0.70)` | `glass-bar` |
| `#1F6F70` → `#1A5A5C` → `#173F44` | `bg-banner` | `rgba(14,18,21,0.55)` | `glass-card` |
| `#173F44` (pojedynczo) | `banner-bottom` | `rgba(255,255,255,0.10)` | `glass-fill` |
| `#F7F8F7` | `on-banner` | `rgba(5,7,8,0.50)` | `overlay` |
| `#D6EEEC` | `on-banner-muted` | `#FF4F7B` | `focus` |

Wartości spoza tej tabeli (np. tło podpowiedzi `rgba(29,35,40,0.96)`) traktuj jako jednorazowe detale komponentu, nie jako nowe tokeny.

## Otwarte decyzje

- „Powiadom mnie” (HU-25, dzwonek na piłce): priorytet średni – w MVP pomijamy.
- Znak graficzny logo – w systemie jest tylko logotyp tekstowy.
