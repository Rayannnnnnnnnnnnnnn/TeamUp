# Postęp prac

## Teraz
Sprint 1 (od 24.12.2026). Cel: Gracz otwiera link do Gry i zapisuje się (HU-15).
1. Strona Gry SG-01, tylko odczyt – gotowe: /gra/[id], strona 404, skrypt scripts/dane-testowe.mjs.
2. SG-02, SG-14, SG-15, podgląd linku do Gry i przeglądarka Messengera (WO-05-7) – gotowe; zostaje test w Messengerze na iPhonie po wdrożeniu.
3. Logowanie kodem z e-maila (LG-01–LG-03) – kod gotowy: /logowanie, src/proxy.ts, Konto zapisuje serwer; zostaje ustawienie SMTP i szablonów w panelu Supabase oraz test na telefonie.
4. Zapis na Listę Gry.
5. Widok zapisanego Gracza: SG-06, SG-10.

## Zrobione
Sprint 0 – zakończony 23.12.2026:
- A–D: Next.js 16, Supabase (teamup-dev, CLI), Vercel (https://team-up-bay.vercel.app/).
- E: CLAUDE.md, .claude/settings.json (blokada .env).
- F: tokeny w globals.css, design-system.md, ekrany.md, hi-fi w docs/ekrany/, grafiki piłki.
- G1: fonty w layout.tsx, motyw ciemny, strona /dev/tokeny.
- Tymczasowa strona główna „/” na Vercelu (fonty i kolory z design systemu).
- G3: model danych MVP – migracja z RLS wgrana na teamup-dev, opis tabel dla Drizzle w src/db (npm run db:pull), ERD w docs/model-danych.md.
- G4: połączenie Drizzle (src/db/index.ts), liczba Gier z bazy na stronie głównej, klienci Supabase do logowania i sesji (src/lib/supabase), Vitest z testami Ceny (WO-01-3, WO-01-4).
- G2: komponenty bazowe w src/components/ui (Button, TextField, Segmented, Switch, Checkbox, Sheet, StatusChip), podgląd na /dev/komponenty.
- H: zamknięcie Sprintu 0 (usunięte pliki szablonu z public/, sprawdzony CLAUDE.md).

## Następne
1. Etapy zapisu na Listę Gry i Listy rezerwowej: gdy wygaśnie Zapis tymczasowy, a ktoś czeka na Liście rezerwowej,
   wolne miejsce należy się pierwszej osobie z kolejki, a nie nowej (WO-16-6). Strona Gry jeszcze tego nie uwzględnia.