# Postęp prac

## Teraz
Sprint 1 (od 24.12.2026). Cel: Gracz otwiera link do Gry i zapisuje się (HU-15).
1. Strona Gry SG-01, tylko odczyt – gotowe: /gra/[id], strona 404, skrypt scripts/dane-testowe.mjs.
2. SG-02, SG-14, SG-15, podgląd linku do Gry i przeglądarka Messengera (WO-05-7) – gotowe; zostaje test w Messengerze na iPhonie po wdrożeniu.
3. Logowanie kodem z e-maila (LG-01–LG-03) – gotowe: strona /logowanie w wyglądzie arkusza, src/proxy.ts, Konto zapisuje serwer, e-maile z Resend działają.
4. Zapis na Listę Gry (SG-03–SG-05, HU-15) – gotowe: transakcje w src/db/signups.ts, arkusz w src/app/gra/[id], test wyścigu npm run test:db.
   4b. Cron usuwający wygasłe Zapisy (ARCH-3) – działa od 27.12.2026, odpowiedź 200. Obsługa niżej, w „Cron”.
5. Widok zapisanego Gracza (SG-06, SG-10), tylko odczyt – gotowe: imiona i numer do BLIK-a z src/db/roster.ts,
   Cena na aktualną liczbę grających, dopłata i zwrot od rozpoczęcia Gry (decyzja 178).

## Cron
Co minutę Supabase Cron woła POST /api/tasks, a serwer usuwa wygasłe Zapisy tymczasowe ze wszystkich Gier.
Poprawność zapisu od crona nie zależy: wygasłe miejsca nie są liczone, a każdy nowy zapis sam sprząta swoją Grę.
Bez crona imię i e-mail z niedokończonego zapisu tylko leżą w bazie dłużej.
Sekret: CRON_SECRET na Vercelu i ta sama wartość w Supabase Vault pod nazwą cron_secret.

Sprawdzenie (edytor SQL w Supabase):
- wygasłe Zapisy, ma być 0: `select count(*) from signups where expires_at < now() - interval '2 minutes';`
- odpowiedzi serwera z 6 godzin, ma być 200:
  `select created, status_code, content, error_msg from net._http_response order by created desc limit 5;`
  401: sekrety się różnią albo po dodaniu zmiennej nie było wdrożenia. 500: zobacz logi Vercela.
  Brak wierszy: nie ma sekretu w Vault albo cron jest wyłączony.
- uruchomienia: `select status, return_message, start_time from cron.job_run_details order by start_time desc limit 5;`
  „succeeded” znaczy tylko, że zapytanie w bazie się udało. O wyniku mówi status_code.

Wyłączenie (true włącza z powrotem):
`select cron.alter_job((select jobid from cron.job where jobname = 'zadania-co-minute'), active := false);`

## Zrobione
Sprint 0 – zakończony 23.12.2026:
- A–D: Next.js 16, Supabase (teamup-dev, CLI), Vercel (https://letsteamup.pl).
- E: CLAUDE.md, .claude/settings.json (blokada .env).
- F: tokeny w globals.css, design-system.md, ekrany.md, hi-fi w docs/ekrany/, grafiki piłki.
- G1: fonty w layout.tsx, motyw ciemny, strona /dev/tokeny.
- Tymczasowa strona główna „/” na Vercelu (fonty i kolory z design systemu).
- G3: model danych MVP – migracja z RLS wgrana na teamup-dev, opis tabel dla Drizzle w src/db (npm run db:pull), ERD w docs/model-danych.md.
- G4: połączenie Drizzle (src/db/index.ts), liczba Gier z bazy na stronie głównej, klienci Supabase do logowania i sesji (src/lib/supabase), Vitest z testami Ceny (WO-01-3, WO-01-4).
- G2: komponenty bazowe w src/components/ui (Button, TextField, Segmented, Switch, Checkbox, Sheet, StatusChip), podgląd na /dev/komponenty.
- H: zamknięcie Sprintu 0 (usunięte pliki szablonu z public/, sprawdzony CLAUDE.md).

## Następne
Sprint 2:
- Panel Gry Organizatora (OG-01): zaprojektować i zrobić. Zakres i kody historii w docs/ekrany.md.
- Działania zapisanego Gracza na Stronie Gry (SG-06 – SG-10):
  - „BLIK wysłany”, jego cofnięcie i ponowne wysłanie (WO-12-3 – WO-12-5),
  - zmiana sposobu płatności (WO-12-7, WO-12-8),
  - „Wypisz się” z informacją o Okresie zwrotu (HU-19),
  - „Zgłoś Gracza” i „Zgłoś Grę” (HU-30).
- Widok osoby na Liście rezerwowej (SG-11).

Obowiązkowe przed pilotażem (decyzja 178):
- „BLIK wysłany” zapisuje w payments.amount kwotę widoczną w tej chwili; tak samo potwierdzenie przez Organizatora
  bez „BLIK wysłany” (WO-11-3). Do tego czasu payments.amount to kwota początkowa, a nie zapłacona.
- OG-01: kwota, dopłata albo zwrot przy każdym Graczu.
- Ta sama kwota w Moich Grach (HU-27).

Osobno: daty wysłania i potwierdzenia Wpłaty (migracja); bez nich kroki w SG-07 – SG-09 są bez dat.

Pozostałe:
1. Lista rezerwowa: awans i e-mail o awansie w funkcji sprzątającej (cleanUpGame w src/db/signups.ts).
   Osoba na rezerwie (SG-11) widzi prawdziwy stan z bazy, bez rachunku z countSpots, który oddaje puste miejsca
   rezerwie. Gracz z Listy Gry już tak ma (countRosterSpots).
2. Przed pilotażem: regulamin, limit prób zapisu z jednego urządzenia i podniesienie limitu e-maili na godzinę w Supabase.
3. Do obserwacji: przy logowaniu czasem pojawia się w konsoli błąd React #419. Przyczyna nieznana.
   Gdy wróci, sprawdzić logi Vercela.
