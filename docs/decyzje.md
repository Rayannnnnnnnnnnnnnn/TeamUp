# TeamUp – decyzje z implementacji

Decyzje podjęte od rozpoczęcia implementacji. Numeracja jest wspólna z rozdziałem 6
w `docs/TeamUp-dokumentacja-wymagan.md` (decyzje 1–166) i zaczyna się od 167.
Tamten dokument to wersja oddana promotorowi, więc nowych decyzji do niego nie dopisujemy.

Zasady:
- Gdy decyzja stąd zmienia wcześniejszą, obowiązuje nowsza, a kolumna „Status” mówi, którą zmienia.
- Nową decyzję dopisuje się dopiero, gdy Rayan ją zatwierdzi. Propozycje tu nie trafiają.

| Nr | Data | Decyzja | Uzasadnienie | Status |
| --- | --- | --- | --- | --- |
| 167 | 23.12 | Serwer aplikacji (K2) łączy się z bazą (K4) przez ORM Drizzle. Klient Supabase służy tylko do logowania i sesji (K3). Źródłem prawdy o strukturze bazy są migracje SQL w `supabase/migrations`; opis tabel dla Drizzle generuje się z bazy. | Cała logika zostaje na serwerze, transakcje (np. zajęcie ostatniego miejsca, decyzja 16) są w TypeScripcie, a reguły łatwiej testować. Odrzucono klienta Supabase do wszystkiego, bo transakcje musiałyby być funkcjami w bazie. | Ustalone; doprecyzowuje decyzję 149 i relację R7 |
| 168 | 23.12 | Każde zapisanie się na Grę tworzy nowy Zapis z własną Wpłatą. Gracz może mieć najwyżej jeden Zapis na Grę w stanie innym niż „Wypisany”; pilnuje tego częściowy indeks unikalny w bazie. Uwaga do implementacji: widok Organizatora grupuje wypisanych po Graczu, żeby wielokrotne zapisy i wypisania nie zaśmiecały listy. | Po ponownym zapisie poprzednia Wpłata „Do zwrotu” zostaje nietknięta, a wygaśnięcie nowego Zapisu tymczasowego nie usuwa historii. Odrzucono osobną tabelę trzymanych miejsc i wiele Wpłat w jednym Zapisie. | Ustalone; zmienia decyzję 89 |
| 169 | 23.12 | Baza przechowuje tylko stany Gry „Zaplanowana” i „Odwołana”. „Rozpoczęta” i „zakończona” są wyliczane z godziny rozpoczęcia i zakończenia. | Wartości, którą da się wyliczyć, nie zapisujemy, bo mogłaby się rozjechać z godziną Gry. | Ustalone; doprecyzowuje decyzje 142 i 155 |
| 170 | 23.12 | Lista poziomów z ekranu DG-01 jest ostateczna: Nowicjusz (D), Początkujący (DD), Rekreacyjny (C), Rekreacyjny+ (CC), Średniozaawansowany (B), Średniozaawansowany+ (BB), Zaawansowany (A), Wyczynowy (AA), razem z opisami z ekranu. Gra może mieć kilka poziomów. | Zgodne z oznaczeniami na grupach na Facebooku. | Ustalone; zamyka kwestię z `docs/ekrany.md` (DG-01) |
| 171 | 23.12 | Wybór Gra publiczna albo prywatna (WO-01-6) ma priorytet średni, jak Katalog Gier (HU-29), i nie wchodzi do MVP. | Bez Katalogu Gier ten wybór niczego nie zmienia. | Ustalone; zmienia priorytet WO-01-6 |
| 172 | 23.12 | Seria Gier powtarza się w wybrane dni tygodnia, jak budzik. Powtarzanie „co ile dni” odpada. Rzadsze Gry, np. raz w miesiącu, Organizator dodaje ręcznie. | Stałe ekipy grają zwykle w te same dni tygodnia, a prosty wybór wystarcza. | Ustalone; upraszcza HU-03 |
| 173 | 23.12 | Sposób płatności i karta Multisport są zapisane przy Zapisie, a nie przy Wpłacie. Gracz wybiera je przy zapisie, także na Listę rezerwową. Wpłata powstaje, gdy Gracz trafia na Listę Gry, i dopiero wtedy może zmienić sposób płatności. | Rezerwowy awansuje automatycznie, więc wybór musi być znany wcześniej, a Wpłaty jeszcze wtedy nie ma. | Ustalone; zmienia miejsce atrybutów z decyzji 103 i 161 |
