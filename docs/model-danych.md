# TeamUp – model danych MVP

Zatwierdzony 23.12.2026. Uzasadnienia: decyzje 167–173
w dzienniku decyzji (`docs/TeamUp-dokumentacja-wymagan.md`, rozdz. 6). Po utworzeniu migracji
źródłem prawdy jest `supabase/migrations`, a ten plik opisuje, co i dlaczego tam jest.

## Diagram ERD

```mermaid
erDiagram
  profiles ||--o{ games : organizuje
  profiles ||--o{ game_series : prowadzi
  profiles |o--o{ signups : "zapisuje się"
  venues ||--o{ games : "miejsce Gry"
  game_series |o--o{ games : tworzy
  games ||--o{ signups : ma
  signups ||--o| payments : rozlicza
```

## Zasady wspólne

- Każda tabela ma `id` (uuid) i `created_at`. Czas zapisujemy jako `timestamptz`.
- Kwoty są w groszach, jako liczby całkowite (16,67 zł = 1667).
- RLS jest włączony na każdej tabeli, bez polityk dla przeglądarki. Dane czyta i zapisuje tylko serwer.
- Nie zapisujemy tego, co da się wyliczyć: Ceny Gry, liczby wolnych miejsc, numeru w kolejce,
  stanów „Rozpoczęta” i „zakończona”.

## profiles (Konto)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| id | uuid, FK do auth.users | nie | ten sam numer co w Supabase Auth; e-mail zostaje w Auth |
| name | text | nie | imię |

## venues (Obiekt sportowy)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| name | text | tak | nazwa; może jej nie być przy własnym adresie |
| address | text | nie | adres |
| city | text | nie | miasto |

## game_series (Seria Gier)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| organizer_id | FK do profiles | nie | Organizator |
| source_game_id | FK do games | nie | Gra, z której powstała; z niej kopiowane są dane kolejnych Gier |
| weekdays | lista liczb 1–7 | nie | dni tygodnia, 1 = poniedziałek (decyzja 172) |
| lead_days | int, domyślnie 7 | nie | ile dni wcześniej powstaje kolejna Gra |
| ends_on | date | tak | dzień zakończenia |
| notify_new_games | boolean, domyślnie false | nie | e-mail o każdej nowej Grze |
| generated_until | date | tak | do którego dnia Seria utworzyła Gry (ślad wykonania z tabeli ARCH-3) |
| status | active, disabled | nie | stan |

Dni i godziny liczymy w strefie Europe/Warsaw, żeby zmiana czasu nie przesuwała Gier.

## games (Gra)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| organizer_id | FK do profiles | nie | Organizator |
| venue_id | FK do venues | nie | Obiekt sportowy |
| series_id | FK do game_series | tak | Seria, do której należy |
| starts_at, ends_at | timestamptz | nie | początek i koniec |
| levels | lista: D, DD, C, CC, B, BB, A, AA | nie | co najmniej jeden poziom (decyzja 170) |
| squad_type | mixed, women, men | nie | Rodzaj składu |
| venue_cost | int | nie | koszt wynajmu obiektu |
| max_players | int | nie | limit miejsc |
| min_players | int | tak | minimum Graczy, tylko przy płatności online (decyzja 179); w MVP puste, kod go nie czyta |
| multisport_price | int | tak | Cena dla posiadaczy karty |
| organizer_plays | boolean, domyślnie false | nie | Organizator zajmuje jedno miejsce bez Zapisu |
| blik_number | text | nie | widzą go tylko Gracze z Listy Gry |
| cash_allowed | boolean, domyślnie false | nie | czy można płacić gotówką |
| refund_hours | 24, 12, 6, 3 albo 0; domyślnie 3 | nie | koniec Okresu zwrotu, w godzinach przed Grą |
| entrance, parking, directions, court_sector, description | text | tak | Informacje dodatkowe |
| status | planned, cancelled | nie | decyzja 169 |
| cancel_reason | text | tak | powód odwołania |

Ograniczenia: koniec po początku; limit większy od 0; minimum od 1 do limitu; kwoty nieujemne.

## signups (Zapis)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| game_id | FK do games | nie | Gra |
| player_id | FK do profiles | tak | puste tylko, dopóki osoba nie potwierdzi e-maila |
| name, email | text | tak | dane osoby w trakcie zapisu; czyszczone po potwierdzeniu |
| expires_at | timestamptz | tak | koniec trzymania miejsca; tylko w stanach tymczasowych |
| waitlisted_at | timestamptz | tak | od kiedy czeka w rezerwie; wyznacza kolejność |
| withdrawn_at | timestamptz | tak | kiedy się wypisał; potrzebne do WO-11-4 |
| payment_method | blik, cash | nie | decyzja 173 |
| has_multisport | boolean, domyślnie false | nie | decyzja 173 |
| removal_reason | text | tak | powód usunięcia |
| status | pending, confirmed, waitlist_pending, waitlist_confirmed, withdrawn, removed | nie | stany ze Słownika |

Ograniczenia:
- częściowy indeks unikalny (game_id, player_id) dla stanów innych niż withdrawn (decyzja 168);
- player_id wymagane poza stanami pending i waitlist_pending;
- expires_at wymagane w stanach pending i waitlist_pending;
- waitlisted_at wymagane w stanach waitlist_pending i waitlist_confirmed;
- withdrawn_at wymagane w stanie withdrawn.

## payments (Wpłata)

| Pole | Typ | Puste? | Opis |
| --- | --- | --- | --- |
| signup_id | FK do signups, unikalne | nie | najwyżej jedna Wpłata na Zapis |
| amount | int | nie | Cena z chwili powstania Wpłaty (z kartą Multisport Cena dla posiadaczy karty); później się nie zmienia (decyzja 179) |
| status | to_pay, awaiting_confirmation, confirmed, not_confirmed, to_refund | nie | statusy płatności poza serwisem |
| previous_status | jak status | tak | do cofnięcia zmiany (WO-11-7, WO-12-4) |

Wpłata powstaje, gdy Zapis przechodzi w stan confirmed: od razu, po kodzie albo po awansie.

## O czym pamiętać przy implementacji

- Puste miejsca = limit − miejsce Organizatora (gdy gra) − Zapisy confirmed − Zapisy pending przed `expires_at`.
  Należą się najpierw Liście rezerwowej, a dopiero reszta to wolne miejsca dla nowych osób. Liczy to jedna funkcja
  (`countSpots`), z której korzysta i strona, i serwer przyjmujący zapis.
- Zajęcie miejsca i awans: jedna transakcja z blokadą wiersza Gry (decyzja 16). Każda zaczyna od `cleanUpGame`
  w `src/db/signups.ts`, która usuwa wygasłe Zapisy tej Gry (co minutę woła ją też zadanie z `src/db/tasks.ts`); „Zmień e-mail” też kończy się tą funkcją.
- Czyj jest Zapis tymczasowy: ciasteczko `httpOnly` z id Zapisu, a przy potwierdzeniu także ten sam e-mail w sesji.
- Kwota zapisanego Gracza to zawsze `payments.amount` (decyzja 179). Liczy ją raz `playerPrice` (`src/lib/price.ts`),
  gdy powstaje Wpłata; strona już jej nie przelicza.
- Cudze imiona czytają tylko dwa zapytania i każde samo sprawdza, kto pyta; nikt inny nie dostaje żadnego wiersza:
  - `getRosterView` (`src/db/roster.ts`) dla Gracza: wychodzi od Zapisu confirmed osoby z sesji; czyta też `blik_number`,
  - `getOrganizerPanel` (`src/db/organizer-panel.ts`) dla Organizatora: warunek `organizer_id` jest w zapytaniu; bez e-maili.
- Wyścigi o miejsce sprawdza `npm run test:db` na Postgresie w Dockerze.
- Osoba niezalogowana może już mieć aktywny Zapis na tę Grę. Po wpisaniu kodu indeks odrzuci drugi:
  serwer usuwa wtedy Zapis tymczasowy i pokazuje istniejący.
- `previous_status` pamięta jeden krok wstecz. Gdy przy cofaniu nie wiadomo, do czego wrócić (np. Gracz cofa
  „Wysłałem” po tym, jak Organizator cofnął swoją pomyłkę), Wpłata wraca do `to_pay`.
- „Cofnij” przy potwierdzeniu działa tylko, gdy `previous_status` to status sprzed potwierdzenia (`to_pay`,
  `awaiting_confirmation`, `not_confirmed`); po cofnięciu `previous_status` jest puste. Dlatego przejście z `confirmed`
  do `to_refund` (wypisanie, usunięcie, odwołanie) zapisuje `previous_status = confirmed`: tego „Cofnij” nie rusza.
  Reguły są w `src/lib/payment-confirm.ts`, wspólne dla ekranu i serwera.
- `blik_number` serwer wysyła tylko Graczom z Listy Gry i Organizatorowi.

## Poza pierwszą migracją

- Zgłoszenia, Sprawy, Administrator i blokady Kont: osobna migracja przy E-06 (nadal MVP).
- Płatność online, Wypłaty, tryb płatności, widoczność Gry, Prośby o powiadomienie: po MVP.
