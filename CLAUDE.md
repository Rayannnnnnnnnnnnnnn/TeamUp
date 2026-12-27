@AGENTS.md

# TeamUp — kontekst projektu

Aplikacja webowa do organizowania amatorskich Gier sportowych (na start siatkówka), projekt licencjacki.
Jeden autor, budżet zerowy (darmowe plany usług), Polska, interfejs po polsku, mobile-first.

## Gdzie szukać
- Wymagania: docs/TeamUp-dokumentacja-wymagan.md. Szukaj po kodach zamiast czytać całość:
  HU-xx (historia użytkownika), WO-xx-y (warunek odbioru), „decyzja N”, AD-0x (diagram aktywności),
  K1–K5 / Z1–Z6 / R1–R17 (architektura, rozdz. 5). Encje, atrybuty i tabele stanów: Słownik.
- Ekrany: docs/ekrany.md (kody SG/DG/MG/OG/LG, zakres MVP), wzorce hi-fi HTML w docs/ekrany/ (motyw ciemny).
- Wygląd: docs/design-system.md + tokeny w src/app/globals.css (@theme).
- Decyzje: dziennik w rozdz. 6 wymagań. Decyzje od 167 zapadły w trakcie implementacji: przeczytaj je przed pracą
  nad logiką lub bazą. Gdy coś się różni, nowsza decyzja wygrywa ze starszą i z resztą dokumentu.
  Nową decyzję dopisuj tam na końcu, dopiero po mojej zgodzie.
- Model danych: docs/model-danych.md (opis), supabase/migrations/ (źródło prawdy), opis tabel dla Drizzle generowany z bazy.

## Komendy
- Dev: npm run dev | Build: npm run build | Lint: npm run lint | Typecheck: npx tsc --noEmit
- Testy: npm test (Vitest), pojedynczy plik: npx vitest run <ścieżka>
- Testy na prawdziwej bazie (wyścig o miejsce): npm run test:db, wymaga włączonego Dockera
- Nowa migracja: npx supabase migration new <nazwa> → próba: npx supabase db push --remote --dry-run
  → po mojej zgodzie: npx supabase db push --remote (bez --remote celuje w bazę lokalną)
- Po każdej migracji: npm run db:pull (generuje src/db/schema.ts i relations.ts; tych dwóch plików nie edytuj ręcznie)

## Architektura (nie łamać)
- Cała logika biznesowa po stronie serwera (Server Actions / route handlers). Komponenty klienta
  nie zapisują do bazy bezpośrednio. Wyjątek: logowanie przez Supabase Auth.
- Dane czyta i zapisuje serwer przez Drizzle; klient Supabase tylko do logowania i sesji (decyzja 167).
- RLS włączony na każdej tabeli; brak polityk zapisu dla przeglądarki.
- Zajmowanie miejsc (Zapis, awans z Listy rezerwowej) w jednej transakcji (decyzja 16);
  ograniczenia integralności w bazie, np. najwyżej jeden Zapis w stanie innym niż
  withdrawn na Gracza na Grę (decyzja 168).
- Zadania czasowe: Supabase Cron woła endpoint zadań w serwerze; logika zadań w kodzie, terminy w bazie.
- Webhook Stripe: zawsze weryfikuj podpis przed zmianą statusu.
- Zmiany w bazie tylko migracjami, nigdy ręcznie w panelu Supabase.
- Wgranej migracji nie zmieniamy: poprawka to nowa migracja. db push zawsze dopiero po mojej zgodzie.
- Klucz secret Supabase tylko na serwerze, nigdy z przedrostkiem NEXT_PUBLIC_.

## Zakres
- Implementujemy MVP: historie z priorytetem wysokim. Pomijamy elementy oznaczone jako
  „druga iteracja” / system docelowy, nawet jeśli są na ekranach hi-fi.

## Nazwy: Słownik → kod (kod po angielsku, teksty interfejsu po polsku)
Encje (tabele / typy):
Gra=Game, Seria Gier=GameSeries, Gracz=Player, Organizator=Organizer, Konto=Profile,
Obiekt sportowy=Venue, Zapis=Signup, Wpłata=Payment, Wypłata=Payout,
Rachunek do Wypłat=PayoutAccount, Prośba o powiadomienie=SpotAlert, Zgłoszenie=Report, Sprawa=Case.
Pola i pojęcia:
Cena=price, Składka=share, Nadwyżka=surplus, Okres zwrotu=refundHours, Tryb płatności Gry=paymentMode.
Lista Gry=roster, Lista rezerwowa=waitlist (nie są tabelami: to Zapisy Gry w danym stanie).
Stany Zapisu:
Zapisany tymczasowo=pending, Zapisany na Grę=confirmed,
Zapisany tymczasowo na Liście rezerwowej=waitlist_pending, Na Liście rezerwowej=waitlist_confirmed,
Wypisany=withdrawn, Usunięty=removed.
W tekstach interfejsu używaj dokładnie terminów ze Słownika.

## UI
- Kolory, fonty, odstępy, promienie tylko z tokenów; żadnych wartości wpisanych na sztywno.
- Najpierw komponent z src/components/ui; nowy twórz tylko, gdy go brak.
- Mobile-first (projekt na ~390 px), dostępność WCAG 2.1 AA.

## Współpraca
- Uczę się TypeScript i Next.js. Po każdej zmianie krótko wyjaśnij, który plik za co odpowiada
  i jak płyną dane. Przy decyzjach architektonicznych najpierw pokaż opcje i różnice, potem rekomendację.
- Testy Vitest dla logiki biznesowej (stany, wyliczenia), nazwane kodami WO.