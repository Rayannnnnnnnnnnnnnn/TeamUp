Spis treści

[1. Wstęp i ogólny opis systemu
[3](#wstęp-i-ogólny-opis-systemu)](#wstęp-i-ogólny-opis-systemu)

[Cel, odbiorcy i zakres dokumentu
[3](#cel-odbiorcy-i-zakres-dokumentu)](#cel-odbiorcy-i-zakres-dokumentu)

[Dokumenty powiązane [3](#dokumenty-powiązane)](#dokumenty-powiązane)

[Problem [3](#problem)](#problem)

[Cel systemu i korzyści
[4](#cel-systemu-i-korzyści)](#cel-systemu-i-korzyści)

[Aktorzy i systemy zewnętrzne
[4](#aktorzy-i-systemy-zewnętrzne)](#aktorzy-i-systemy-zewnętrzne)

[Zakres funkcjonalny [4](#zakres-funkcjonalny)](#zakres-funkcjonalny)

[Poza zakresem [5](#poza-zakresem)](#poza-zakresem)

[Założenia i ograniczenia
[5](#założenia-i-ograniczenia)](#założenia-i-ograniczenia)

[Wymagania niefunkcjonalne
[5](#wymagania-niefunkcjonalne)](#wymagania-niefunkcjonalne)

[Układ dokumentu [6](#układ-dokumentu)](#układ-dokumentu)

[Oznaczenia [6](#oznaczenia)](#oznaczenia)

[2. Słownik [6](#słownik)](#słownik)

[Role użytkowników [7](#role-użytkowników)](#role-użytkowników)

[Obiekty biznesowe [7](#obiekty-biznesowe)](#obiekty-biznesowe)

[3. Epiki i historie użytkownika
[14](#epiki-i-historie-użytkownika)](#epiki-i-historie-użytkownika)

[E-01 Tworzenie i prowadzenie Gry
[14](#e-01-tworzenie-i-prowadzenie-gry)](#e-01-tworzenie-i-prowadzenie-gry)

[E-02 Zbiórka pieniędzy za wynajem obiektu
[14](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu)](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu)

[E-03 Zapis na Grę [14](#e-03-zapis-na-grę)](#e-03-zapis-na-grę)

[E-04 Informacje o Grze i historia Gier
[14](#e-04-informacje-o-grze-i-historia-gier)](#e-04-informacje-o-grze-i-historia-gier)

[E-05 Znajdowanie Gier
[14](#e-05-znajdowanie-gier)](#e-05-znajdowanie-gier)

[E-06 Granie z wiarygodnymi ludźmi
[14](#e-06-granie-z-wiarygodnymi-ludźmi)](#e-06-granie-z-wiarygodnymi-ludźmi)

[4. Diagramy aktywności
[43](#diagramy-aktywności)](#diagramy-aktywności)

[AD-01 Utworzenie i udostępnienie Gry
[43](#ad-01-utworzenie-i-udostępnienie-gry)](#ad-01-utworzenie-i-udostępnienie-gry)

[AD-02 Zapis na Grę [43](#ad-02-zapis-na-grę)](#ad-02-zapis-na-grę)

[AD-03 Wypisanie z Listy Gry
[43](#ad-03-wypisanie-z-listy-gry)](#ad-03-wypisanie-z-listy-gry)

[AD-04 Rozliczenie Wpłaty poza serwisem
[43](#ad-04-rozliczenie-wpłaty-poza-serwisem)](#ad-04-rozliczenie-wpłaty-poza-serwisem)

[AD-05 Rozliczenie Gry z płatnością online
[43](#ad-05-rozliczenie-gry-z-płatnością-online)](#ad-05-rozliczenie-gry-z-płatnością-online)

[AD-06 Odwołanie Gry [43](#ad-06-odwołanie-gry)](#ad-06-odwołanie-gry)

[5. Architektura systemu
[54](#architektura-systemu)](#architektura-systemu)

[Opis architektury [54](#opis-architektury)](#opis-architektury)

[Tabela ARCH-1. Elementy architektury
[55](#tabela-arch-1.-elementy-architektury)](#tabela-arch-1.-elementy-architektury)

[Tabela ARCH-2. Relacje
[56](#tabela-arch-2.-relacje)](#tabela-arch-2.-relacje)

[Tabela ARCH-3. Zadania uruchamiane upływem czasu
[56](#tabela-arch-3.-zadania-uruchamiane-upływem-czasu)](#tabela-arch-3.-zadania-uruchamiane-upływem-czasu)

[6. Dziennik decyzji [58](#_Toc248257799)](#_Toc248257799)

# 1. Wstęp i ogólny opis systemu

Rozdział opisuje cel i zakres dokumentu, a następnie problem, na który
odpowiada TeamUp, cel systemu, jego użytkowników, zakres funkcjonalny,
granice, założenia i wymagania niefunkcjonalne.

## Cel, odbiorcy i zakres dokumentu

Dokument opisuje wymagania systemu TeamUp, tworzonego w ramach pracy
dyplomowej. Jest podstawą implementacji pierwszej wersji (MVP) i jej
oceny. Odbiorcami są promotor, autor, który na jego podstawie
implementuje system, oraz osoby, które w przyszłości będą rozwijać
aplikację.

Dokument opisuje system docelowy; historie z priorytetem wysokim tworzą
MVP (decyzja [8](#d-8)). Historie drugiej iteracji
([HU-14](#hu-14-włącz-rozliczenie-miesięczne), HU-17, HU-18) są
wskazane, ale nieopisane. Dokument nie obejmuje projektu ekranów, modelu
bazy danych, regulaminu serwisu ani opisu badań, który zawiera Załącznik
A.

## Dokumenty powiązane

- **Karta projektu** (10.11.2026) – pierwotny pomysł, funkcje i zakres
  MVP; dokument roboczy autora, niedołączony, bo jego treść zastępuje ta
  dokumentacja.
- **Załącznik A – Badania użytkowników i analiza konkurencji** (osobny
  plik): metoda i rejestr badań, wyniki wywiadów z organizatorami
  ([O1](TeamUp-zalacznik-A.docx#o1)–[O4](TeamUp-zalacznik-A.docx#o4)) i
  graczami
  ([G1](TeamUp-zalacznik-A.docx#g1)–[G4](TeamUp-zalacznik-A.docx#g4)),
  obserwacje
  ([OB1](TeamUp-zalacznik-A.docx#ob1)–[OB2](TeamUp-zalacznik-A.docx#ob2)),
  wątki z analizy
  ([W1](TeamUp-zalacznik-A.docx#w1)–[W15](TeamUp-zalacznik-A.docx#w15)),
  model przepływu graczy ([MP-01](TeamUp-zalacznik-A.docx#mp-01)) oraz
  rozwiązania konkurencyjne
  ([KON-1](TeamUp-zalacznik-A.docx#kon-1)–[KON-5](TeamUp-zalacznik-A.docx#kon-5)).
- **Wzory promotora** – przykład słownika i przykład architektury,
  według których powstały rozdziały 2 i 5.

## Problem

Amatorskie gry w siatkówkę organizuje się dziś przez grupy na Facebooku
i Messengera. Badania (Załącznik A) pokazują, że w szukaniu graczy ten
sposób się sprawdza: na dużej grupie skład kompletuje się szybko
([W2](TeamUp-zalacznik-A.docx#w2)), a stała ekipa uzupełnia braki z
Facebooka ([W1](TeamUp-zalacznik-A.docx#w1)). Problemy pojawiają się
później, między ogłoszeniem a Grą.

Problemy potwierdzone w kilku źródłach:

- **Późne rezygnacje** zdarzają się często, a zastępstwo Organizator
  szuka ręcznie; nie ma listy rezerwowej, z której ktoś automatycznie
  zajmie wolne miejsce ([W3](TeamUp-zalacznik-A.docx#w3)).
- **Koszt brakujących osób** i późnej rezygnacji rozkłada się według
  niepisanych zasad, które nie wszyscy znają
  ([W4](TeamUp-zalacznik-A.docx#w4)).
- **Komunikacja** jest rozproszona między postami na grupie a
  wiadomościami w Messengerze; przed pierwszą grą na nowym obiekcie
  gracze dopytują o wejście, parking, BLIK i sektor boiska
  ([W1](TeamUp-zalacznik-A.docx#w1),
  [W11](TeamUp-zalacznik-A.docx#w11)).
- **Gracz** szukający Gry poza swoją ekipą wielokrotnie przegląda nowe
  posty, bo nie wie, kiedy pojawi się wolne miejsce
  ([W12](TeamUp-zalacznik-A.docx#w12),
  [W15](TeamUp-zalacznik-A.docx#w15),
  [MP-01](TeamUp-zalacznik-A.docx#mp-01)).

Hipotezy z jednego źródła albo z głosami przeciw – projekt je
uwzględnia, ale się na nich nie opiera:

- **Pieniądze poza systemem** – Gracz nie ma pewności zwrotu przy
  odwołaniu Gry, a Organizator, że wszyscy zapłacą; płatność w serwisie
  oferuje już konkurencja ([KON-2](TeamUp-zalacznik-A.docx#kon-2)). Głos
  przeciw: [O1](TeamUp-zalacznik-A.docx#o1) mówi, że nikt nie odmówił
  jej zapłaty ([W6](TeamUp-zalacznik-A.docx#w6)). Dlatego płatność poza
  serwisem zostaje obok płatności online (decyzja [9](#d-9)).
- **Ręczna praca Organizatora** – samo ogłoszenie nie jest problemem, bo
  powstaje przez „kopiuj-wklej” gotowej treści
  ([W7](TeamUp-zalacznik-A.docx#w7)). Uciążliwe może być ręczne
  prowadzenie listy i rezerwy oraz rozliczenie miesięczne w arkuszu
  ([W5](TeamUp-zalacznik-A.docx#w5), jedno źródło). Dlatego tworzenie
  Gry nie może trwać dłużej niż dziś, a Rozliczenie miesięczne trafia do
  drugiej iteracji ([HU-14](#hu-14-włącz-rozliczenie-miesięczne)).

## Cel systemu i korzyści

Celem TeamUp jest ujednolicenie zasad zapisu, rezygnacji i płatności
oraz przeniesienie do systemu pracy, którą Organizator powtarza przy
każdej Grze (lista, rezerwa, zastępstwa), bez zastępowania Messengera
jako miejsca rozmowy między Graczami.

**Korzyści dla Organizatora:**

- mniej ręcznej pracy: system prowadzi Listę Gry i Listę rezerwową,
  zbiera i rozlicza Wpłaty, informuje Graczy o zmianach i odwołaniu Gry,
  a Seria Gier tworzy kolejne Gry automatycznie;
- zasady zwrotów i wypisania ustala raz, przy tworzeniu Gry, zamiast
  rozstrzygać każdy przypadek osobno;
- przy płatności online pewność otrzymania pieniędzy za wynajem obiektu;
- historia wszystkich prowadzonych Gier w jednym miejscu.

**Korzyści dla Gracza:**

- wyszukiwanie Gier na liście i mapie z filtrami;
- więcej możliwości zapisu: Lista rezerwowa z automatycznym awansem i
  Prośba o powiadomienie o wolnym miejscu;
- jasne i jednakowe zasady płatności, zwrotów i wypisania, znane przed
  zapisem;
- wszystkie informacje o Grze, jej uczestnikach i płatnościach w jednym
  miejscu, razem z historią Gier.

## Aktorzy i systemy zewnętrzne

Z systemu korzystają trzy role (szczegóły w Słowniku):

- **Gracz** – szuka Gier, zapisuje się na nie, płaci Cenę i zgłasza
  nieprawidłowości.
- **Organizator** – tworzy i prowadzi Gry oraz Serie Gier, zbiera
  pieniądze za wynajem obiektu. Gracz i Organizator korzystają z tego
  samego Konta.
- **Administrator** – operator serwisu, który rozpatruje Zgłoszenia i
  rozstrzyga Sprawy.

System współpracuje z sześcioma systemami zewnętrznymi (tabela
[ARCH-1](#tabela-arch-1.-elementy-architektury)): operatorem płatności
Stripe Connect (Z1), serwisem e-mail (Z2), logowaniem przez Google (Z3)
i Facebooka (Z4), usługą map opartą na OpenStreetMap (Z5) i usługą
geokodowania (Z6).

## Zakres funkcjonalny

Zakres funkcjonalny dzieli się na sześć obszarów, którym odpowiadają
epiki. We wszystkich obszarach interfejs zapewnia aplikacja webowa K1,
logikę serwer aplikacji K2, a dane przechowuje baza danych K4 (rozdział
5).

| Obszar                                                                     | Epika                                              | Elementy architektury poza K1, K2 i K4 |
|----------------------------------------------------------------------------|----------------------------------------------------|----------------------------------------|
| Tworzenie i prowadzenie Gier oraz Serii Gier                               | [E-01](#e-01-tworzenie-i-prowadzenie-gry)          | K5, Z2, Z4 (podgląd linku), Z6         |
| Zbiórka pieniędzy za wynajem obiektu (Wpłaty, Wypłaty, Rachunek do Wypłat) | [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu) | K5, Z1, Z2                             |
| Zapis na Grę, Lista rezerwowa i Prośba o powiadomienie                     | [E-03](#e-03-zapis-na-grę)                         | K3, Z1, Z2, K5                         |
| Informacje o Grze i historia Gier                                          | [E-04](#e-04-informacje-o-grze-i-historia-gier)    | –                                      |
| Znajdowanie Gier na liście i mapie                                         | [E-05](#e-05-znajdowanie-gier)                     | Z5                                     |
| Zgłoszenia i Sprawy                                                        | [E-06](#e-06-granie-z-wiarygodnymi-ludźmi)         | Z1, Z2                                 |

## Poza zakresem

- **Czat** – komunikacja odbywa się dziś w Messengerze, a inne funkcje
  mają wyższy priorytet; czat to kierunek rozwoju na odległą przyszłość.
- **Grupy i funkcje społecznościowe** – społeczności tworzą się na
  Messengerze, najpopularniejszej takiej platformie, więc TeamUp nie
  przejmuje tej roli na starcie.
- **Profil gracza** – mniej istotny dla głównych procesów, odłożony na
  później.
- **Organizowanie Gier w imieniu Organizatorów** – TeamUp ma upraszczać
  pracę Organizatora, a nie wydłużać proces ani przejmować jego roli;
  nie pozwala na to też darmowy charakter aplikacji.
- **Publikowanie postów w grupach na Facebooku** – niemożliwe ze względu
  na zasady Facebooka; Organizator kopiuje gotowy link i treść posta
  ([HU-05](#hu-05-udostępnij-grę)).
- **Aplikacja mobilna i logowanie przez Apple** – wymagają dodatkowych
  kosztów i czasu; pilotaż i pierwsza wersja działają w przeglądarce, a
  aplikacja mobilna jest planowana po pracy dyplomowej.
- **Inne sporty niż siatkówka** – planowane po pilotażu (decyzja
  [158](#d-158)).

## Założenia i ograniczenia

- **Jeden autor bez budżetu** – system tworzy jedna osoba, bez środków
  na inwestycję, dlatego korzysta z darmowych lub tanich planów usług
  (Vercel, Supabase).
- **Technologia** – Next.js (TypeScript), Supabase i Vercel; cała logika
  na serwerze aplikacji (decyzje [4](#d-4), [149](#d-149)).
- **Najpierw siatkówka** – kolejne sporty po pilotażu i zebraniu opinii,
  bo aplikacja ma uwzględniać specyfikę każdego sportu (np. Pozycje w
  Grze na ustawienia), tak aby osoby uprawiające dany sport widziały
  dbałość o szczegóły.
- **Darmowa aplikacja** – TeamUp nie pobiera własnej prowizji (decyzja
  [30](#d-30)): na starcie nie ma czasu na związane z tym kwestie
  prawne, a brak opłat zachęca do korzystania z aplikacji. Model pozwala
  w przyszłości wprowadzić prowizję, jeśli nie zaszkodzi to
  użytkownikom.
- **Tylko Polska** – inne kraje mogą mieć inną specyfikę, a Gracze
  przesyłają pieniądze BLIK-iem, który działa w Polsce.

## Wymagania niefunkcjonalne

- **Ochrona danych osobowych (RODO)** – system zbiera tylko imię i adres
  e-mail; imiona widzą wyłącznie Gracze z tej samej listy (decyzje
  [14](#d-14), [125](#d-125)). Zasady przetwarzania danych określa
  regulamin.
- **Działanie w przeglądarkach wbudowanych** – strona Gry działa tak
  samo w przeglądarce wbudowanej w Facebooka i Messengera jak w zwykłej
  ([WO-05-7](#wo-05-7)), a link do Gry ma podgląd w Messengerze i na
  grupie (R15).
- **Bezpieczeństwo płatności** – płatności obsługuje wiarygodny operator
  płatności (Stripe Connect, Z1); TeamUp nie przechowuje danych kart ani
  kont bankowych, a przy płatności online pieniądze trafiają do
  Organizatora dopiero 24–48 godzin po rozpoczęciu Gry (decyzje
  [54](#d-54), [72](#d-72)).
- **Bezpieczeństwo dostępu** – logowanie obsługuje gotowa usługa
  uwierzytelniania (K3), a wszystkie zmiany danych przechodzą przez
  serwer aplikacji (decyzja [149](#d-149)).
- **Działanie na telefonie** – interfejs jest projektowany najpierw dla
  telefonu i dopasowuje się do szerokości ekranu, bo Gracze otwierają
  link do Gry głównie z Messengera na telefonie
  ([W1](TeamUp-zalacznik-A.docx#w1), [WO-05-7](#wo-05-7)).
- **Wydajność** – strona Gry otwiera się na telefonie w czasie do 3
  sekund przy połączeniu mobilnym, a potwierdzenie zapisu bez płatności
  online pojawia się w czasie do 2 sekund.
- **Dostępność** – interfejs spełnia wytyczne WCAG 2.1 na poziomie AA:
  kontrast tekstu, obsługa klawiaturą i czytnikiem ekranu, opisy pól
  formularzy.
- **Czas dostarczenia wiadomości** – wiadomości e-mail z historii
  użytkownika docierają w ciągu 3 minut od zdarzenia.
- **Odpowiedzialność** – regulamin zastrzega, że TeamUp nie odpowiada za
  organizację Gier ani za pieniądze przekazywane Organizatorom, a
  Administrator jedynie pomaga przeciwdziałać nadużyciom i odzyskać
  pieniądze (decyzje [71](#d-71), [133](#d-133)).

## Układ dokumentu

1.  **Wstęp i ogólny opis systemu** – ten rozdział.
2.  **Słownik** – role użytkowników, obiekty biznesowe, ich atrybuty
    oraz tabele stanów.
3.  **Epiki i historie użytkownika** – sześć epik
    ([E-01](#e-01-tworzenie-i-prowadzenie-gry)–[E-06](#e-06-granie-z-wiarygodnymi-ludźmi)),
    34 historie (31 opisanych, 3 w drugiej iteracji) z warunkami odbioru
    i diagram przypadków użycia dla każdej epiki.
4.  **Diagramy aktywności** – sześć głównych procesów
    ([AD-01](#ad-01-utworzenie-i-udostępnienie-gry)–[AD-06](#ad-06-odwołanie-gry)).
5.  **Architektura systemu** – diagram kontenerów (ARCH-01), opis
    architektury, tabele elementów, relacji i zadań uruchamianych
    upływem czasu.
6.  **Dziennik decyzji** – wszystkie decyzje projektowe z uzasadnieniem
    i źródłem.

Kody historii, warunków odbioru, epik i diagramów oraz numery decyzji w
tekście są klikalne. Kody z badań prowadzą do Załącznika A (plik
TeamUp-zalacznik-A.pdf), jeśli oba pliki leżą w tym samym folderze.

## Oznaczenia

| Oznaczenie                                                                                                                                                                                                                                                                                                                                                                                              | Znaczenie                                                                                                                                  |
|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| [E-01](#e-01-tworzenie-i-prowadzenie-gry), [HU-01](#hu-01-dodaj-nową-grę), [WO-01-3](#wo-01-3)                                                                                                                                                                                                                                                                                                          | epika, historia użytkownika i warunek odbioru (trzeci warunek historii [HU-01](#hu-01-dodaj-nową-grę))                                     |
| [AD-01](#ad-01-utworzenie-i-udostępnienie-gry); A3, D2, T1                                                                                                                                                                                                                                                                                                                                              | diagram aktywności; jego akcja, decyzja i zdarzenie czasowe                                                                                |
| U1, K2, Z1, R7                                                                                                                                                                                                                                                                                                                                                                                          | elementy i relacje architektury (tabele [ARCH-1](#tabela-arch-1.-elementy-architektury) i [ARCH-2](#tabela-arch-2.-relacje))               |
| decyzja [30](#d-30)                                                                                                                                                                                                                                                                                                                                                                                     | wpis nr 30 w Dzienniku decyzji                                                                                                             |
| Gra, Gracz, Wpłata                                                                                                                                                                                                                                                                                                                                                                                      | wielka litera oznacza pojęcie ze Słownika                                                                                                  |
| [O1](TeamUp-zalacznik-A.docx#o1)–[O4](TeamUp-zalacznik-A.docx#o4), [G1](TeamUp-zalacznik-A.docx#g1)–[G4](TeamUp-zalacznik-A.docx#g4), [OB1](TeamUp-zalacznik-A.docx#ob1)–[OB2](TeamUp-zalacznik-A.docx#ob2); [W1](TeamUp-zalacznik-A.docx#w1)–[W15](TeamUp-zalacznik-A.docx#w15); [MP-01](TeamUp-zalacznik-A.docx#mp-01); [KON-1](TeamUp-zalacznik-A.docx#kon-1)–[KON-5](TeamUp-zalacznik-A.docx#kon-5) | pozycje Załącznika A: wywiady z organizatorami i graczami, obserwacje, wątki z analizy, model przepływu graczy i rozwiązania konkurencyjne |

# 2. Słownik

Pojęcia podzielono na role użytkowników i obiekty biznesowe; w każdej
grupie są ułożone alfabetycznie (decyzja [144](#d-144)). Tabele stanów i
statusów stoją pod pojęciem, którego dotyczą. Pojęcia, które są
atrybutami innego pojęcia, opisano przy nim; poniższa tabela wskazuje,
gdzie ich szukać.

| Pojęcie                                                                                                                                                                              | Opisane przy |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------|
| Cena, Dane obowiązkowe Gry, Gra na ustawienia, Informacje dodatkowe, Lista Gry, Lista rezerwowa, Nadwyżka, Okres zwrotu, Organizator gra, Rodzaj składu, Składka, Tryb płatności Gry | Gra          |
| Prowizja operatora płatności                                                                                                                                                         | Wpłata       |
| Rozliczenie miesięczne                                                                                                                                                               | Seria Gier   |

## Role użytkowników

Rola opisuje, w jakim celu osoba korzysta z systemu, a nie etykietę
osoby: ta sama osoba może być Graczem w jednej Grze i Organizatorem w
innej. Obie role odsyłają do tego samego Konta, a każda ma tylko
atrybuty swojej roli.

### Administrator

Operator serwisu, który rozpatruje Zgłoszenia i prowadzi Sprawy w panelu
administratora. Nie jest rolą Konta (decyzja [55](#d-55)).

**Atrybuty:** adres e-mail (identyfikator), imię i nazwisko, zbiór
prowadzonych Spraw.

### Gracz

Osoba, która szuka Gier, zapisuje się na nie i bierze w nich udział.
Gracz bez Konta przegląda Katalog Gier i strony Gier, a Konto dostaje
przy pierwszym zapisie, gdy potwierdzi adres e-mail. Prośbę o
powiadomienie i Zgłoszenie może wysłać tylko Gracz z Kontem (decyzje
[106](#d-106), [132](#d-132), [165](#d-165)).

**Atrybuty:** adres e-mail (identyfikator; u Gracza z Kontem – adres
Konta), Konto (jeśli Gracz je ma), historia Zapisów, zbiór Próśb o
powiadomienie, zbiór wysłanych Zgłoszeń.

### Organizator

Osoba, która tworzy Grę i kompletuje skład.

**Atrybuty:** Konto (identyfikator), zbiór Gier, zbiór Serii Gier,
Rachunek do Wypłat (decyzje [113](#d-113), [154](#d-154)), zaległość
(Prowizje operatora płatności do potrącenia z kolejnej Wypłaty; przepada
po 3 miesiącach od powstania; decyzje [104](#d-104), [153](#d-153)).

## Obiekty biznesowe

### Gra

Wydarzenie sportowe tworzone przez Organizatora, które odbywa się w
określonym terminie na Obiekcie sportowym i na które mogą zapisywać się
Gracze.

**Atrybuty:** numer Gry (identyfikator), Organizator, dane obowiązkowe
Gry, minimalna liczba Graczy (opcjonalnie, tylko przy płatności online;
decyzja [179](#d-179)), Cena (wyliczana; decyzja [30](#d-30)),
Organizator gra (tak albo nie; decyzja [152](#d-152)),
Cena dla posiadaczy karty Multisport (opcjonalnie; decyzja
[161](#d-161)), dane do przelewu i dopuszczenie gotówki (przy płatności
poza serwisem), Informacje dodatkowe (opcjonalnie), widoczność
(publiczna albo prywatna; decyzje [136](#d-136), [140](#d-140)), Gra na
ustawienia (tak albo nie), Seria Gier (jeśli Gra do niej należy), Lista
Gry, Lista rezerwowa, zbiór Próśb o powiadomienie, Wypłata (przy
płatności online), powód odwołania (opcjonalnie), stan.

Atrybuty Gry, które w historiach mają własną nazwę:

- **Cena** – kwota, którą płaci Gracz: jego Składka, a przy płatności
  online Składka powiększona o Prowizję operatora płatności (decyzje
  [30](#d-30), [122](#d-122)). Przy płatności poza serwisem jest stała:
  nie zależy od liczby zapisanych (decyzja [179](#d-179)). Gra może mieć
  też Cenę dla posiadaczy karty Multisport (decyzja [161](#d-161)).
- **Dane obowiązkowe Gry** – Obiekt sportowy, termin (data, godzina
  rozpoczęcia i godzina zakończenia; decyzja [155](#d-155)), koszt
  wynajmu obiektu, limit miejsc, poziom, Rodzaj składu, Tryb płatności
  Gry i Okres zwrotu. Organizator podaje je przy tworzeniu Gry i nie
  może ich później zmienić (decyzja [28](#d-28), [WO-02-2](#wo-02-2)).
- **Gra na ustawienia** – Gra, w której miejsca są przypisane do Pozycji
  na boisku; funkcja drugiej iteracji (decyzja [159](#d-159)).
- **Informacje dodatkowe** – opcjonalne dane Gry, które nie zmieniają
  warunków udziału: dojazd, parking, wejście na obiekt, sektor boiska i
  opis Organizatora. Jedyne dane Gry, które można zmienić po jej
  utworzeniu (decyzja [28](#d-28)).
- **Lista Gry** – zajęte miejsca z limitu miejsc: Zapisy w stanach
  „Zapisany na Grę” i „Zapisany tymczasowo” oraz miejsce Organizatora,
  gdy Organizator gra (decyzja [152](#d-152)). Zapis „Zapisany
  tymczasowo” Lista Gry pokazuje jako „osoba w trakcie zapisu”, bez
  imienia ([WO-15-2](#wo-15-2)).
- **Lista rezerwowa** – kolejka Zapisów w stanach „Na Liście rezerwowej”
  i „Zapisany tymczasowo na Liście rezerwowej”: nowy Zapis staje na
  końcu kolejki, a gdy na Liście Gry zwolni się miejsce, pierwszy Gracz
  z kolejki awansuje, a pozostali przesuwają się o jeden numer w
  kolejce. Gracz z Zapisem na Liście rezerwowej to rezerwowy; rezerwowy
  bez awansu to taki, który do rozpoczęcia Gry nie awansował do Listy
  Gry.
- **Nadwyżka** – część Wpłat ponad kwotę należną za wynajem, czyli ponad
  koszt wynajmu obiektu pomniejszony o udział Organizatora, gdy
  Organizator gra (to kwota Wypłaty; decyzja [152](#d-152)). Powstaje
  tylko przy płatności online, gdy Cena jest liczona od minimalnej liczby
  Graczy, a na Liście Gry jest więcej osób. Wraca do Graczy przy
  rozpoczęciu Gry, dzielona równo między Wpłaty (przy różnych Cenach –
  proporcjonalnie do Wpłat). Przy płatności poza serwisem Cena jest
  stała, więc Nadwyżki nie ma (decyzje [30](#d-30), [68](#d-68),
  [161](#d-161), [179](#d-179)).
- **Okres zwrotu** – czas od zapisu do wybranego przez Organizatora
  momentu przed rozpoczęciem Gry (24 h, 12 h, 6 h, 3 h przed Grą albo
  rozpoczęcie), w którym Gracz może się wypisać i odzyskać pieniądze;
  domyślnie kończy się 3 h przed Grą (decyzje [17](#d-17), [34](#d-34)).
- **Organizator gra** – zaznaczone przez Organizatora przy tworzeniu
  Gry: Organizator zajmuje jedno miejsce na Liście Gry bez Zapisu i bez
  Wpłaty, a koszt wynajmu obiektu jest dzielony także na niego (decyzja
  [152](#d-152)).
- **Rodzaj składu** – określa, kto może się zapisać ze względu na płeć:
  skład mieszany, damski albo męski (decyzja [33](#d-33)).
- **Składka** – koszt wynajmu obiektu podzielony przez limit miejsc, a
  przy płatności online przez minimalną liczbę Graczy, gdy Organizator ją
  ustawił; część Ceny, która trafia do Organizatora (decyzje
  [30](#d-30), [179](#d-179)).
- **Tryb płatności Gry** – sposób rozliczenia udziału w Grze wybrany
  przez Organizatora: płatność online albo płatność poza serwisem; tryby
  się nie mieszają.

**Stany Gry**

| Stan        | Znaczenie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Może przejść do                                                |
|-------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------|
| Zaplanowana | Gra utworzona, która jeszcze się nie rozpoczęła; Gracze mogą się zapisywać. W widokach Gier oznaczona jako „zaplanowana”.                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Rozpoczęta, Odwołana                                           |
| Rozpoczęta  | Nadeszła godzina rozpoczęcia Gry. Przy płatności online powstaje Wypłata (decyzja [67](#d-67)). W widokach Gier Gra jest oznaczona jako „rozpoczęta”, a po godzinie zakończenia jako „zakończona” ([HU-27](#hu-27-przeglądaj-swoje-gry), [HU-28](#hu-28-przeglądaj-gry-które-organizujesz); decyzja [155](#d-155)). Oznaczenie „zakończona” mówi tylko, że minęła godzina zakończenia; czy Gra faktycznie się odbyła, rozstrzyga wyłącznie Sprawa. Gdy Sprawa ustali, że Gra się nie odbyła, Gra zostaje w tym stanie, a skutek opisuje anulowana Wypłata (decyzja [142](#d-142)). | stan końcowy (odwołanie nie jest możliwe; decyzja [41](#d-41)) |
| Odwołana    | Organizator odwołał Grę przed jej rozpoczęciem ([HU-04](#hu-04-odwołaj-grę)) albo zrobił to Administrator jako środek w Sprawie (decyzja [129](#d-129)). Zapisy zostają w swoich stanach, a o zwrotach decyduje status Wpłaty (decyzja [38](#d-38)); wyjątkiem są Zapisy tymczasowe, które są usuwane razem z trwającą płatnością ([WO-04-4](#wo-04-4), [WO-04-5](#wo-04-5)).                                                                                                                                                                                                      | stan końcowy (odwołania nie można cofnąć; decyzja [42](#d-42)) |

### Katalog Gier

Publiczny wykaz Gier, w którym Gracz szuka Gry, do której może dołączyć:
lista, mapa i filtry ([HU-29](#hu-29-znajdź-grę); decyzja
[138](#d-138)). Pokazuje Gry publiczne w stanie Zaplanowana, także te
oznaczone jako pełne (decyzje [136](#d-136), [157](#d-157)).

**Atrybuty:** zbiór Gier publicznych, filtry (termin, miasto, Obiekt
sportowy, poziom, Rodzaj składu, Cena, tylko z wolnymi miejscami).

### Konto

Tożsamość osoby w TeamUp, która łączy jej Zapisy, Gry, Prośby o
powiadomienie i Zgłoszenia; jedno Konto obsługuje obie role: Gracza i
Organizatora. Konto powstaje, gdy osoba po raz pierwszy potwierdzi adres
e-mail: przy zapisie, przed utworzeniem Gry, przed Prośbą o
powiadomienie albo przed Zgłoszeniem ([WO-25-2](#wo-25-2),
[WO-30-2](#wo-30-2)).

Osoba jest zalogowana, gdy w danej przeglądarce potwierdziła, że to jej
Konto; niezalogowany Gracz z Kontem zapisuje się tak samo jak Gracz bez
Konta (decyzja [165](#d-165)). Sposoby logowania (kod e-mail i Google)
opisuje architektura (K3, Z3).

**Atrybuty:** adres e-mail (identyfikator), imię, blokada tworzenia Gier
(tak albo nie; nie blokuje zapisów), koniec blokady (przy blokadzie
czasowej), stan.

**Stany Konta**

| Stan                | Znaczenie                                                                                                                                                             | Może przejść do                                                          |
|---------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Aktywne             | Osoba może zapisywać się na Gry i tworzyć Gry, chyba że ma blokadę tworzenia Gier.                                                                                    | Zablokowane czasowo, Zablokowane trwale                                  |
| Zablokowane czasowo | Administrator zablokował Konto do określonego dnia jako środek w Sprawie; osoba nie może zapisywać się na Gry ani ich tworzyć (decyzje [129](#d-129), [143](#d-143)). | Aktywne (po końcu blokady albo po odwołaniu), Zablokowane trwale         |
| Zablokowane trwale  | Administrator zablokował Konto bez terminu jako środek w Sprawie (decyzje [129](#d-129), [143](#d-143)).                                                              | Aktywne (po odwołaniu i ponownym otwarciu Sprawy; decyzja [135](#d-135)) |

Zablokowany Gracz nie jest automatycznie usuwany z Gier; Administrator
sam wybiera, z których Gier go usunąć (decyzja [131](#d-131)).

### Obiekt sportowy

Hala albo boisko na świeżym powietrzu, np. do siatkówki plażowej, na
którym odbywa się Gra. Organizator wybiera je z bazy obiektów sportowych
albo podaje własny adres (decyzje [141](#d-141), [145](#d-145)). W
wyrażeniach takich jak „koszt wynajmu obiektu” czy „wejście na obiekt”
dokument używa krótszej formy „obiekt”.

**Atrybuty:** adres (identyfikator), nazwa, miasto (z adresu), położenie
na mapie, zbiór Gier.

### Pozycja

Funkcja zawodnika na boisku w Grze na ustawienia, np. rozgrywający albo
libero.

**Atrybuty:** nazwa (identyfikator). Pozycje zostaną opisane w drugiej
iteracji razem z Grą na ustawienia (decyzja [159](#d-159)).

### Prośba o powiadomienie

Zamówiona przez Gracza z Kontem wiadomość e-mail, którą dostaje, gdy w
pełnej Grze zwolni się miejsce, którego nie zajmie nikt z Listy
rezerwowej. Nie jest Zapisem, nie wymaga Wpłaty i nie daje
pierwszeństwa.

**Atrybuty:** Gracz i Gra (identyfikator), data włączenia.

Prośba działa do rozpoczęcia albo odwołania Gry, do zapisu Gracza na
Listę Gry albo Listę rezerwową albo do jej wyłączenia przez Gracza
(decyzje [105](#d-105)–[107](#d-107), [124](#d-124)); nie ma osobnych
stanów.

### Rachunek do Wypłat

Rachunek Organizatora u operatora płatności, na który trafiają Wypłaty.
Organizator podłącza go, podając operatorowi płatności swoje dane i
numer rachunku bankowego ([HU-10](#hu-10-podłącz-rachunek-do-wypłat)).
Bez zweryfikowanego Rachunku do Wypłat Organizator nie może tworzyć Gier
z płatnością online (decyzje [113](#d-113), [154](#d-154)).

**Atrybuty:** Organizator (identyfikator), rachunek bankowy (przechowuje
operator płatności), stan.

**Stany Rachunku do Wypłat**

| Stan                  | Znaczenie                                                                                                                                                    | Może przejść do                                                                                                                                                                                             |
|-----------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Niepodłączony         | Organizator nie podłączył rachunku albo go odłączył.                                                                                                         | W trakcie weryfikacji                                                                                                                                                                                       |
| W trakcie weryfikacji | Organizator przekazał dane operatorowi płatności, który je sprawdza; płatności online nie można jeszcze wybrać (decyzja [113](#d-113), [WO-10-3](#wo-10-3)). | Zweryfikowany, Weryfikacja nieudana                                                                                                                                                                         |
| Zweryfikowany         | Operator płatności potwierdził dane; Organizator może tworzyć Gry z płatnością online i otrzymywać Wypłaty ([WO-10-4](#wo-10-4)).                            | Niepodłączony, W trakcie weryfikacji (odłączenie albo zmiana rachunku, gdy żadna Wypłata nie czeka na realizację, nie jest zawieszona ani w trakcie realizacji; decyzja [114](#d-114), [WO-10-5](#wo-10-5)) |
| Weryfikacja nieudana  | Operator płatności nie potwierdził danych; Organizator widzi to w ustawieniach (decyzja [154](#d-154), [WO-10-6](#wo-10-6)).                                 | W trakcie weryfikacji (ponowna próba)                                                                                                                                                                       |

### Seria Gier

Zbiór zasad ustalonych przez Organizatora, według których co określony
czas i z określonym wyprzedzeniem automatycznie powstają kolejne Gry z
tymi samymi Danymi obowiązkowymi Gry.

**Atrybuty:** numer Serii (identyfikator), Organizator, Gra, z której
powstała, częstotliwość (co ile albo w jakie dni tygodnia), wyprzedzenie
(domyślnie 1 tydzień), dzień zakończenia (opcjonalnie), wiadomości o
nowych Grach (tak albo nie), Rozliczenie miesięczne (tak albo nie),
zbiór utworzonych Gier, stan.

- **Rozliczenie miesięczne** – rozliczanie Wpłat z Graczami raz w
  miesiącu na podstawie podsumowania Gier z Serii; funkcja drugiej
  iteracji (decyzja [101](#d-101),
  [HU-14](#hu-14-włącz-rozliczenie-miesięczne)).

**Stany Serii Gier**

| Stan      | Znaczenie                                                                                                                                                                       | Może przejść do                                    |
|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------|
| Aktywna   | Seria tworzy kolejne Gry; jej ustawień nie można zmienić (decyzja [128](#d-128)). Nowe Gry dziedziczą widoczność Gry, z której powstała Seria (decyzja [140](#d-140)).          | Wyłączona                                          |
| Wyłączona | Organizator wyłączył Serię, minął dzień zakończenia albo Administrator wyłączył ją jako środek w Sprawie (decyzje [45](#d-45), [129](#d-129)). Utworzone Gry zostają bez zmian. | stan końcowy (Organizator może włączyć nową Serię) |

### Sprawa

Prowadzone przez Administratora rozpatrzenie nieprawidłowości dotyczącej
Gry albo Konta, zakończone wynikiem z uzasadnieniem. Najwyżej jedna na
Grę; Sprawa dotycząca Gry obejmuje też Konto Organizatora i Serię Gier
(decyzje [61](#d-61)–[64](#d-64)).

**Atrybuty:** numer Sprawy (identyfikator), Administrator, przedmiot
(Gra albo Konto), zbiór Zgłoszeń, wynik, uzasadnienie, rozstrzygnięcie
Wypłaty (wypłata Organizatorowi, zwrot Graczom albo nie dotyczy; decyzja
[77](#d-77)), zbiór zastosowanych środków (ostrzeżenie, usunięcie albo
zmiana treści, odwołanie Gry ze zwrotami, wyłączenie Serii, blokada
tworzenia Gier, czasowa albo trwała blokada Konta; decyzja
[129](#d-129)), stan.

**Stany Sprawy**

| Stan      | Znaczenie                                                                                                                                                                                   | Może przejść do                                                                                                                |
|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------|
| Otwarta   | Administrator analizuje Sprawę; może prosić o wyjaśnienia, np. dowód rezerwacji obiektu, przesyłane e-mailem (decyzja [135](#d-135)). Wypłata za Grę jest zawieszona (decyzja [70](#d-70)). | Zamknięta                                                                                                                      |
| Zamknięta | Sprawa rozstrzygnięta: ma wynik, uzasadnienie i zastosowane środki. Stany są celowo proste, bo rozstrzyga człowiek (decyzja [76](#d-76)).                                                   | Otwarta (po odwołaniu e-mailem, z decyzji Administratora; po rozstrzygnięciu pieniędzy już tylko w sprawie środków wobec Kont) |

### Wpłata

Rozliczenie należności, którą Gracz ma wobec Organizatora za udział w
jednej Grze: kwota, sposób zapłaty i status – od chwili zapisu (status
„Do zapłaty” albo „W trakcie płatności”) do zwrotu. Samą czynność
przekazania pieniędzy dokument nazywa płatnością.

**Atrybuty:** numer Wpłaty (identyfikator), Zapis, kwota (Składka i
Prowizja operatora płatności; decyzja [122](#d-122)), sposób płatności
(online, BLIK albo gotówka; decyzja [103](#d-103)), karta Multisport
(tak albo nie; decyzja [161](#d-161)), kwota do zwrotu, kwota zwrócona
(decyzja [69](#d-69)), status.

- **Prowizja operatora płatności** – opłata, którą operator płatności
  pobiera za płatność online, zwrot i przelew Wypłaty; płaci ją Gracz w
  Cenie albo Organizator przez potrącenie z Wypłaty (decyzje
  [102](#d-102), [104](#d-104), [122](#d-122)). TeamUp nie pobiera
  własnej prowizji (decyzja [30](#d-30)). Słowo „prowizja” bez
  dopowiedzenia oznacza w dokumencie zawsze Prowizję operatora
  płatności.

**Statusy Wpłaty – płatność online**

| Status              | Znaczenie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Może przejść do                                                                                      |
|---------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------|
| W trakcie płatności | Gracz płaci przy zapisie na Listę Gry albo Listę rezerwową, a miejsce jest trzymane na czas płacenia. Nieudana płatność, upływ czasu albo odwołanie Gry przerywa płatność i usuwa Wpłatę razem z Zapisem (decyzja [39](#d-39), [WO-04-4](#wo-04-4)).                                                                                                                                                                                                                                                              | Opłacona                                                                                             |
| Opłacona            | Płatność udana. Zostaje, gdy Gra się odbyła albo gdy Gracz wypisał się po Okresie zwrotu albo został usunięty przez Administratora w ramach Sprawy, a nikt nie zajął jego miejsca, także jeśli Gra zostanie potem odwołana (decyzje [37](#d-37), [134](#d-134)). Przy rozpoczęciu Gry kwota trafia do Wypłaty (decyzja [67](#d-67)).                                                                                                                                                                              | Do zwrotu                                                                                            |
| Do zwrotu           | Pieniądze mają wrócić do Gracza: wypisanie w Okresie zwrotu, wypisanie z Listy rezerwowej, rezerwowy bez awansu, późne wypisanie z zastępstwem (decyzja [36](#d-36)), usunięcie przez Organizatora (decyzja [23](#d-23)), odwołanie Gry (decyzja [38](#d-38)), Nadwyżka (decyzja [68](#d-68)), anulowana Wypłata (decyzje [57](#d-57), [70](#d-70)). Kwota do zwrotu mówi, czy zwrot obejmuje całość, czy część, i jest pomniejszona o Prowizję operatora płatności, gdy ponosi ją Gracz (decyzja [102](#d-102)). | Zwrócona                                                                                             |
| Zwrócona            | Zwrot zrealizowany; kwota zwrócona mówi, ile oddano.                                                                                                                                                                                                                                                                                                                                                                                                                                                              | stan końcowy po zwrocie całości; Do zwrotu (zwrot pozostałej części, np. Sprawa po zwrocie Nadwyżki) |

Późne wypisanie bez zastępstwa nie ma osobnego statusu: Zapis „Wypisany”
ze Wpłatą „Opłacona” oznacza, że pieniądze zostają u Organizatora.

**Statusy Wpłaty – płatność poza serwisem**

| Status                 | Znaczenie                                                                                                                                                                                                                                   | Może przejść do                                                                                                                                                                                                                                         |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Do zapłaty             | Gracz jest na Liście Gry, także po awansie, i jeszcze nie zapłacił (decyzja [120](#d-120)). Wpłata gotówką zostaje w tym statusie do końca Gry, bo Organizator jej nie potwierdza (decyzje [110](#d-110), [118](#d-118)).                   | Czeka na potwierdzenie, Potwierdzona, Do zwrotu (potwierdzenie Wpłaty Gracza, który wypisał się w Okresie zwrotu; decyzja [116](#d-116))                                                                                                                |
| Czeka na potwierdzenie | Gracz zaznaczył „Wysłałem”. Przy odwołaniu Gry Organizator musi ją rozstrzygnąć (decyzja [108](#d-108)).                                                                                                                                    | Potwierdzona, Niepotwierdzona, Do zwrotu (potwierdzenie przy odwołaniu Gry albo po wypisaniu w Okresie zwrotu; decyzje [108](#d-108), [116](#d-116)), poprzedni status: Do zapłaty albo Niepotwierdzona (cofnięcie przez Gracza; decyzja [121](#d-121)) |
| Potwierdzona           | Organizator potwierdził otrzymanie pieniędzy.                                                                                                                                                                                               | Do zwrotu, poprzedni status (cofnięcie pomyłki Organizatora; decyzja [117](#d-117))                                                                                                                                                                     |
| Niepotwierdzona        | Organizator nie otrzymał pieniędzy; Gracz dostaje wiadomość e-mail (decyzja [115](#d-115)).                                                                                                                                                 | Czeka na potwierdzenie, Potwierdzona, Do zwrotu (potwierdzenie po wypisaniu w Okresie zwrotu; decyzja [116](#d-116)), poprzedni status (cofnięcie pomyłki; decyzja [117](#d-117))                                                                       |
| Do zwrotu              | Organizator ma oddać pieniądze poza serwisem: wypisanie w Okresie zwrotu, usunięcie albo odwołanie Gry (decyzje [94](#d-94), [109](#d-109)), także gdy Organizator potwierdzi Wpłatę Gracza, który już się wypisał (decyzja [116](#d-116)). | stan końcowy (zwrot odbywa się poza serwisem)                                                                                                                                                                                                           |

### Wypłata

Przekazanie Organizatorowi pieniędzy z Wpłat za Grę z płatnością online.
Wypłata powstaje przy rozpoczęciu Gry (decyzja [67](#d-67)), a potem
może zostać zrealizowana, zawieszona przez Sprawę albo anulowana, gdy
Administrator ustali, że Gra się nie odbyła (decyzje [70](#d-70),
[77](#d-77)). Gra odwołana i Gra z płatnością poza serwisem nie mają
Wypłaty (decyzje [66](#d-66), [67](#d-67)).

**Atrybuty:** Gra (identyfikator), kwota (suma Wpłat pomniejszona o
Nadwyżkę; decyzje [67](#d-67), [68](#d-68), [152](#d-152)), potrącenia
(Prowizje operatora płatności i zaległość Organizatora; decyzja
[104](#d-104)), termin zlecenia, stan.

**Stany Wypłaty**

| Stan                 | Znaczenie                                                                                                                                                                                                                 | Może przejść do                                                                                              |
|----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| Czeka na realizację  | Od rozpoczęcia Gry przez 24 godziny; gdy czeka nierozpatrzone Zgłoszenie „Gra się nie odbyła”, do jego rozpatrzenia albo wycofania, najdłużej 48 godzin od rozpoczęcia (decyzje [72](#d-72), [74](#d-74), [112](#d-112)). | W trakcie realizacji, Zawieszona                                                                             |
| W trakcie realizacji | Przelew na Rachunek do Wypłat zlecony, czeka na potwierdzenie operatora płatności. Nieudany przelew zostaje w tym stanie do wyjaśnienia, a Organizator dostaje wiadomość e-mail (decyzja [99](#d-99)).                    | Zrealizowana                                                                                                 |
| Zrealizowana         | Pieniądze trafiły do Organizatora; Sprawa otwarta później nie zmienia stanu (decyzja [71](#d-71)).                                                                                                                        | stan końcowy                                                                                                 |
| Zawieszona           | Administrator otworzył Sprawę dotyczącą Gry (decyzja [70](#d-70)).                                                                                                                                                        | W trakcie realizacji (rozstrzygnięcie „wypłata Organizatorowi”), Anulowana (rozstrzygnięcie „zwrot Graczom”) |
| Anulowana            | Administrator ustalił w Sprawie, że Gra się nie odbyła; Wpłaty Graczy przechodzą do statusu „Do zwrotu” (decyzje [57](#d-57), [77](#d-77), [142](#d-142)).                                                                | stan końcowy                                                                                                 |

### Zapis

Rekord udziału Gracza w jednej Grze. Powstaje, gdy Gracz zapisuje się na
Listę Gry albo Listę rezerwową, i pokazuje, na którym etapie jest jego
udział: trzymane miejsce, miejsce na Liście Gry, oczekiwanie w kolejce,
rezygnacja albo usunięcie. Zostaje także po wypisaniu i usunięciu, żeby
system pamiętał przebieg udziału (decyzja [89](#d-89)).

**Atrybuty:** Gracz i Gra (identyfikator; jeden Zapis na Gracza na Grę,
decyzja [89](#d-89)), numer w kolejce (na Liście rezerwowej), Pozycja (w
Grze na ustawienia), Wpłata, powód usunięcia (opcjonalnie), stan.

**Stany Zapisu**

| Stan                                     | Znaczenie                                                                                                                                                                                                                                                                                     | Może przejść do                                                                                                                                          |
|------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| Zapisany tymczasowo                      | Gracz ma miejsce na Liście Gry przez 2 minuty, dopóki nie potwierdzi adresu e-mail (niezalogowany) albo nie zapłaci (płatność online). Po upływie czasu, po nieudanej płatności albo po odwołaniu Gry Zapis jest usuwany, a miejsce wraca do puli ([WO-04-4](#wo-04-4), [WO-04-5](#wo-04-5)). | Zapisany na Grę                                                                                                                                          |
| Zapisany tymczasowo na Liście rezerwowej | Jak wyżej, ale Gracz zajmuje numer w kolejce na Liście rezerwowej. Po upływie czasu, po nieudanej płatności albo po odwołaniu Gry Zapis jest usuwany.                                                                                                                                         | Na Liście rezerwowej                                                                                                                                     |
| Zapisany na Grę                          | Gracz ma potwierdzone miejsce w Grze: zapisał się jako zalogowany w Grze bez płatności online, spełnił warunki zapisu albo awansował.                                                                                                                                                         | Wypisany, Usunięty                                                                                                                                       |
| Na Liście rezerwowej                     | Gracz czeka na zwolnienie miejsca; w Grze z płatnością online ma już opłaconą Wpłatę. Gdy Gra rozpocznie się bez awansu, Zapis zostaje w tym stanie, a Wpłata wraca do Gracza.                                                                                                                | Zapisany na Grę (awans: automatyczny i natychmiastowy po zwolnieniu miejsca), Wypisany                                                                   |
| Wypisany                                 | Gracz zrezygnował z udziału; Zapis zostaje jako ślad rezygnacji, np. do rozliczenia późnej rezygnacji.                                                                                                                                                                                        | Zapisany tymczasowo, Zapisany tymczasowo na Liście rezerwowej, Zapisany na Grę, Na Liście rezerwowej (ponowny zapis na tę samą Grę; decyzja [89](#d-89)) |
| Usunięty                                 | Organizator usunął Gracza z Listy Gry przed rozpoczęciem Gry, opcjonalnie z powodem, albo Administrator usunął go w ramach Sprawy (decyzje [131](#d-131), [134](#d-134)); Zapis zostaje, żeby odróżnić usuniętych od wypisanych.                                                              | stan końcowy dla tej Gry (Gracz może zapisać się na kolejne Gry z Serii; decyzja [87](#d-87))                                                            |

### Zgłoszenie

Informacja od Gracza z Kontem o nieprawidłowości dotyczącej Gry albo
Konta, wraz z powodem (decyzje [56](#d-56), [59](#d-59), [60](#d-60),
[132](#d-132)).

**Atrybuty:** numer Zgłoszenia (identyfikator), zgłaszający (Gracz),
przedmiot (Gra albo Konto), powód (np. obraźliwe treści, podszywanie
się, nieprawdziwa Gra, Gra się nie odbyła, zawyżona Cena, inny z opisem;
decyzja [133](#d-133)), data wysłania, Sprawa (jeśli Zgłoszenie do niej
włączono), wyjaśnienie odrzucenia, stan.

**Stany Zgłoszenia**

| Stan               | Znaczenie                                                                                                                                                                                        | Może przejść do               |
|--------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------|
| Wysłane            | Zgłoszenie czeka na rozpatrzenie przez Administratora. Gracz może je wycofać; wtedy jest usuwane (decyzja [73](#d-73)).                                                                          | Odrzucone, Włączone do Sprawy |
| Odrzucone          | Administrator uznał Zgłoszenie za bezpodstawne; Gracz dostaje wyjaśnienie i adres do kontaktu. Zgłoszenie do Gry z zamkniętą Sprawą jest od razu odrzucane (decyzja [74](#d-74)).                | stan końcowy                  |
| Włączone do Sprawy | Zgłoszenie jest jedną z podstaw Sprawy; o wyniku Gracz dowiaduje się z wiadomości o Sprawie (decyzja [65](#d-65)). Zgłoszenie do Gry z otwartą Sprawą od razu ma ten stan (decyzja [74](#d-74)). | stan końcowy                  |

# 3. Epiki i historie użytkownika

System docelowy ma sześć epik: [E-01](#e-01-tworzenie-i-prowadzenie-gry)
([HU-01](#hu-01-dodaj-nową-grę)–[HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą)),
[E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu)
([HU-08](#hu-08-zobacz-kto-zapłacił)–[HU-14](#hu-14-włącz-rozliczenie-miesięczne)),
[E-03](#e-03-zapis-na-grę)
([HU-15](#hu-15-zapisz-się-na-listę-gry)–[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)),
[E-04](#e-04-informacje-o-grze-i-historia-gier)
([HU-26](#hu-26-zobacz-z-kim-grasz)–[HU-28](#hu-28-przeglądaj-gry-które-organizujesz)),
[E-05](#e-05-znajdowanie-gier) ([HU-29](#hu-29-znajdź-grę)) i
[E-06](#e-06-granie-z-wiarygodnymi-ludźmi)
([HU-30](#hu-30-zgłoś-grę-albo-konto)–[HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy)).
Priorytet wysoki oznacza MVP (decyzja [8](#d-8)). Każda historia ma
autora i status: „zaakceptowana” albo „druga iteracja” (decyzja
[164](#d-164)). Warunki odbioru mają kody WO-numer historii-numer
warunku, np. [WO-01-3](#wo-01-3).

| Kod                                                | Epika                                | Rola                              | Priorytet |
|----------------------------------------------------|--------------------------------------|-----------------------------------|-----------|
| [E-01](#e-01-tworzenie-i-prowadzenie-gry)          | Tworzenie i prowadzenie Gry          | Organizator                       | wysoki    |
| [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu) | Zbiórka pieniędzy za wynajem obiektu | Organizator                       | mieszany  |
| [E-03](#e-03-zapis-na-grę)                         | Zapis na Grę                         | Gracz                             | wysoki    |
| [E-04](#e-04-informacje-o-grze-i-historia-gier)    | Informacje o Grze i historia Gier    | Gracz i Organizator               | wysoki    |
| [E-05](#e-05-znajdowanie-gier)                     | Znajdowanie Gier                     | Gracz                             | średni    |
| [E-06](#e-06-granie-z-wiarygodnymi-ludźmi)         | Granie z wiarygodnymi ludźmi         | Gracz, Organizator, Administrator | wysoki    |

## E-01 Tworzenie i prowadzenie Gry

| Kod                                                        | Tytuł                                      | Priorytet | Ustalenia                                                                                                                                                                                                                           |
|------------------------------------------------------------|--------------------------------------------|-----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [HU-01](#hu-01-dodaj-nową-grę)                             | Dodaj nową Grę                             | wysoki    | Obejmuje wszystkie cechy Gry, w tym godzinę zakończenia, Tryb płatności Gry i Okres zwrotu. Płatność online można wybrać tylko przy podłączonym Rachunku do Wypłat (historia w [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu)). |
| [HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze)         | Edytuj Informacje dodatkowe o Grze         | średni    | Tylko Informacje dodatkowe (dojazd, parking, wejście na obiekt, sektor boiska, opis Organizatora). Dane obowiązkowe i Okres zwrotu się nie zmieniają: zmiana wymaga odwołania Gry i utworzenia nowej.                               |
| [HU-03](#hu-03-włącz-serię-gier)                           | Włącz Serię Gier                           | wysoki    | Osobny cel Organizatora; Serię można włączyć przy tworzeniu Gry albo później. Wyłączenie (np. na koniec sezonu albo przy zmianie obiektu) jest warunkiem [WO-03-5](#wo-03-5).                                                       |
| [HU-04](#hu-04-odwołaj-grę)                                | Odwołaj Grę                                | wysoki    | O odwołaniu decyduje Organizator, także przy braku chętnych; bez automatycznego odwołania.                                                                                                                                          |
| [HU-05](#hu-05-udostępnij-grę)                             | Udostępnij Grę                             | wysoki    | Link do Gry na Messengera i Facebooka (funkcja 1 z karty projektu).                                                                                                                                                                 |
| [HU-06](#hu-06-usuń-gracza-z-listy-gry)                    | Usuń Gracza z Listy Gry                    | wysoki    | Tylko do rozpoczęcia Gry, bez usuwania z Listy rezerwowej. Usunięty Gracz nie zapisze się ponownie na tę Grę, ale może na kolejne Gry z Serii.                                                                                      |
| [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą) | Dowiedz się o niepełnym składzie przed Grą | średni    | Przypomnienie 24 godziny przed Grą, tylko dla Gier utworzonych co najmniej 3 dni wcześniej; w ostatnich 24 godzinach wiadomość po każdym wypisaniu bez zastępstwa (ustalone 27–28.11).                                              |

Wyłączenie Serii Gier jest warunkiem odbioru
[HU-03](#hu-03-włącz-serię-gier) ([WO-03-5](#wo-03-5)) i częścią
przeglądu Serii w [HU-28](#hu-28-przeglądaj-gry-które-organizujesz)
(decyzja [163](#d-163)).

### HU-01 Dodaj nową Grę

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę dodać nową Grę, aby Gracze mogli się na
nią zapisywać.

**Scenariusz:** Organizator dodaje nową Grę: podaje termin (datę,
godzinę rozpoczęcia i godzinę zakończenia), Obiekt sportowy (wybrany z
bazy obiektów sportowych albo własny adres; decyzje [141](#d-141),
[145](#d-145)), koszt wynajmu obiektu, limit miejsc, poziom, Rodzaj
składu i Tryb płatności Gry. Opcjonalnie ustawia Okres zwrotu,
Informacje dodatkowe i Cenę dla posiadaczy karty Multisport (gdy Obiekt
sportowy ma umowę z operatorem karty) oraz zaznacza, czy sam gra. Przy
płatności online może też ustawić minimalną liczbę Graczy. Aplikacja
wylicza Cenę dla Gracza według decyzji [30](#d-30) i [179](#d-179).

**Warunki odbioru:**

**WO-01-1** Zakładając, że Organizator ma Konto, gdy poda wszystkie
obowiązkowe dane Gry, wtedy Gra zostaje utworzona, ma własną stronę i
link ([HU-05](#hu-05-udostępnij-grę)) i pojawia się wśród Gier
Organizatora.

<span id="wo-01-2" class="anchor"></span>**WO-01-2** Gdy Organizator
spróbuje dodać Grę bez którejś z obowiązkowych danych, wtedy Gra nie
zostaje utworzona, a Organizator wie, które dane uzupełnić.

<span id="wo-01-3" class="anchor"></span>**WO-01-3** Zakładając, że
koszt wynajmu obiektu wynosi 200 zł, limit miejsc 12, a Organizator nie
podał minimalnej liczby Graczy, gdy Gracz otworzy stronę Gry, wtedy
widzi Cenę 16,67 zł.

<span id="wo-01-4" class="anchor"></span>**WO-01-4** Zakładając, że Gra
ma płatność online, koszt wynajmu obiektu wynosi 200 zł, limit miejsc
12, a minimalna liczba Graczy 8, gdy Gracz otworzy stronę Gry, wtedy
widzi Składkę 25 zł z informacją, że może się ona zmniejszyć przy
większej liczbie Graczy (decyzje [122](#d-122), [179](#d-179)).

**WO-01-5** Zakładając, że Gra ma płatność online, gdy Gracz otworzy
stronę Gry, wtedy widzi Cenę rozbitą na Składkę i Prowizję operatora
płatności, z informacją, że prowizja nie trafia do TeamUp (decyzja
[122](#d-122)).

<span id="wo-01-6" class="anchor"></span>**WO-01-6** Gdy Organizator
tworzy Grę, wtedy wybiera, czy jest publiczna (widoczna w Katalogu
Gier), czy prywatna (tylko z linkiem); domyślnie Gra jest publiczna
(decyzje [136](#d-136), [140](#d-140)).

**WO-01-7** Gdy Organizator nie wybierze Okresu zwrotu, wtedy Okres
zwrotu kończy się 3 godziny przed rozpoczęciem Gry.

<span id="wo-01-8" class="anchor"></span>**WO-01-8** Zakładając, że
Organizator nie ma Konta, gdy chce dodać Grę, wtedy przed jej
utworzeniem jest proszony o założenie Konta.

<span id="wo-01-9" class="anchor"></span>**WO-01-9** Zakładając, że
Organizator nie ma podłączonego i zweryfikowanego Rachunku do Wypłat,
gdy wybierze płatność online, wtedy przed utworzeniem Gry jest proszony
o podłączenie Rachunku do Wypłat
([HU-10](#hu-10-podłącz-rachunek-do-wypłat)), a do zakończenia
weryfikacji nie może wybrać płatności online, ale może utworzyć Grę z
płatnością poza serwisem (decyzja [113](#d-113)).

<span id="wo-01-10" class="anchor"></span>**WO-01-10** Zakładając, że
Organizator wybiera płatność poza serwisem, gdy tworzy Grę, wtedy podaje
dane do przelewu (np. numer do BLIK-a) i decyduje, czy dopuszcza gotówkę
na miejscu (decyzje [93](#d-93), [119](#d-119)).

<span id="wo-01-11" class="anchor"></span>**WO-01-11** Zakładając, że
limit miejsc wynosi 12, gdy Organizator zaznaczy, że gra, wtedy po
utworzeniu Gry jego imię jest na Liście Gry, Gracze widzą 11 wolnych
miejsc, a Organizator nie ma Wpłaty (decyzja [152](#d-152)).

<span id="wo-01-12" class="anchor"></span>**WO-01-12** Zakładając, że
Obiekt sportowy ma umowę z operatorem karty Multisport, gdy Organizator
poda Cenę dla posiadaczy karty, wtedy strona Gry i treść posta
([HU-05](#hu-05-udostępnij-grę)) pokazują obie Ceny (decyzja
[161](#d-161)).

Zwrot Nadwyżki Ceny i odznaczanie wpłat po Grze należą do
[E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu). Ustalone 23.11:
domyślny Okres zwrotu kończy się 3 h przed Grą (decyzja [34](#d-34)), a
Cena jest zaokrąglana w górę do grosza (decyzja [35](#d-35)).

### HU-02 Edytuj Informacje dodatkowe o Grze

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę edytować Informacje dodatkowe o Grze,
aby poinformować wszystkich Graczy naraz o zmianach.

**Scenariusz:** Organizator zmienia Informacje dodatkowe istniejącej
Gry, np. dopisuje, gdzie jest wejście na obiekt. Nowe informacje
zastępują stare na stronie Gry, a Gracze z Listy Gry i z Listy
rezerwowej otrzymują informację o zmianie
([HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry)).

**Warunki odbioru:**

**WO-02-1** Zakładając, że na Grę są zapisani Gracze, gdy Organizator
zmieni Informacje dodatkowe, wtedy strona Gry pokazuje nowe informacje,
a Gracze z Listy Gry i z Listy rezerwowej otrzymują informację o zmianie
([HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry)).

<span id="wo-02-2" class="anchor"></span>**WO-02-2** Gdy Organizator
spróbuje zmienić dane obowiązkowe Gry (termin z godziną rozpoczęcia i
zakończenia, Obiekt sportowy, koszt wynajmu obiektu, limit miejsc,
poziom, Rodzaj składu, Tryb płatności Gry) lub Okres zwrotu, wtedy
zmiana nie jest możliwa, a Organizator wie, że wymaga ona odwołania Gry
i utworzenia nowej.

<span id="wo-02-3" class="anchor"></span>**WO-02-3** Zakładając, że Gra
należy do Serii Gier, gdy Organizator zmieni jej Informacje dodatkowe,
wtedy wybiera, czy zmiana dotyczy tylko tej Gry, czy także wszystkich
kolejnych Gier z Serii, a kolejne Gry powstają z wybraną wersją
informacji.

Ustalone 23.11 (decyzje [48](#d-48) i [49](#d-49)): wiadomość o zmianie
dostają też Gracze z Listy rezerwowej; żadnych danych obowiązkowych, w
tym limitu miejsc, poziomu i Trybu płatności Gry, nie można zmienić.

### HU-03 Włącz Serię Gier

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę włączyć Serię Gier, abym nie musiał
przed każdą Grą wpisywać tych samych informacji o Grze.

**Scenariusz:** Organizator, tworząc nową Grę albo edytując istniejącą,
włącza Serię Gier. Wybiera, co ile albo w jakie dni tygodnia Gra ma się
powtarzać, z jakim wyprzedzeniem mają powstawać kolejne Gry (domyślnie
tydzień) opcjonalnie dzień zakończenia Serii oraz to, czy chce dostawać
wiadomość e-mail o każdej nowej Grze z Serii. Kolejne Gry o tych samych
danych obowiązkowych powstają automatycznie.

**Warunki odbioru:**

**WO-03-1** Zakładając, że Gra odbywa się 26.11 o 18:00, gdy Organizator
włączy dla niej Serię Gier powtarzaną co tydzień z wyprzedzeniem 1
tygodnia, wtedy 26.11 o 18:00 automatycznie powstaje Gra o tych samych
danych obowiązkowych w terminie 3.12, 18:00, a kolejne powstają co
tydzień w ten sam sposób.

**WO-03-2** Zakładając, że Organizator ustawił koniec Serii na 31.12,
gdy Seria tworzy kolejne Gry, wtedy nie powstaje żadna Gra z terminem po
31.12.

**WO-03-3** Zakładając, że dwie Gry należą do tej samej Serii, gdy Gracz
zapisze się na jedną z nich, wtedy jego Zapis dotyczy tylko tej Gry;
każda Gra ma własną Listę Gry, Listę rezerwową i link.

**WO-03-4** Zakładając, że Gra należy do Serii, gdy Organizator ją
odwoła, wtedy odwołana zostaje tylko ta Gra, a Seria działa dalej i
tworzy kolejne Gry.

<span id="wo-03-5" class="anchor"></span>**WO-03-5** Gdy Organizator
wyłączy Serię w widoku swoich Serii albo w dowolnej Grze z tej Serii,
wtedy nie powstają kolejne Gry, a Gry już utworzone pozostają bez zmian
i nie są odwoływane.

**WO-03-6** Zakładając, że Organizator ma aktywną Serię Gier, a jedyna
przyszła Gra z tej Serii została odwołana albo jeszcze nie powstała, gdy
otworzy widok swoich Serii, wtedy widzi tę Serię z datą następnej Gry i
może ją wyłączyć.

<span id="wo-03-7" class="anchor"></span>**WO-03-7** Zakładając, że
Organizator włączył wiadomości o nowych Grach z Serii, gdy Seria utworzy
kolejną Grę, wtedy w ciągu 3 minut Organizator otrzymuje wiadomość
e-mail z linkiem do tej Gry.

**WO-03-8** Zakładając, że Seria Gier jest aktywna, gdy Organizator chce
zmienić jej ustawienia (częstotliwość, wyprzedzenie, dzień zakończenia),
wtedy nie jest to możliwe, a Organizator widzi, że może wyłączyć Serię i
włączyć nową (decyzja [128](#d-128)).

**WO-03-9** Zakładając, że Gra, z której powstała Seria, jest publiczna,
gdy Seria utworzy kolejną Grę, wtedy nowa Gra też jest publiczna; tak
samo dziedziczona jest prywatność (decyzja [140](#d-140)).

Zmiana Informacji dodatkowych w Grze z Serii („tylko ta Gra” albo „ta i
kolejne”) jest warunkiem [WO-02-3](#wo-02-3). Seria kończy się tylko
przez wyłączenie albo dzień zakończenia (decyzja [45](#d-45)).

### HU-04 Odwołaj Grę

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę odwołać Grę, aby powiadomić wszystkich
zapisanych Graczy, również tych na Liście rezerwowej, że Gra się nie
odbędzie.

**Scenariusz:** Organizator odwołuje Grę, opcjonalnie podając powód (np.
brak chętnych, niedostępny obiekt). Gra przechodzi do stanu „Odwołana”,
Zapisy zostają w swoich stanach, a opłacone Wpłaty Graczy z Listy Gry i
Listy rezerwowej trafiają do zwrotu. Gracze dostają informację o
odwołaniu ([HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry)).

**Warunki odbioru:**

<span id="wo-04-1" class="anchor"></span>**WO-04-1** Zakładając, że w
Grze z płatnością online trzech Graczy z Listy Gry ma Wpłaty „Opłacona”,
a jeden Gracz wypisał się po Okresie zwrotu, gdy Organizator odwoła Grę,
wtedy trzy Wpłaty przechodzą do statusu „Do zwrotu”, a Wpłata wypisanego
Gracza zostaje „Opłacona” (decyzja [37](#d-37)).

**WO-04-2** Gdy Organizator odwoła Grę, wtedy Gra przechodzi do stanu
„Odwołana”, a Zapisy Graczy zostają w stanach sprzed odwołania.

**WO-04-3** Gdy Organizator odwoła Grę, wtedy Gracze z Listy Gry i z
Listy rezerwowej otrzymują informację o odwołaniu
([HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry)), z powodem, jeśli
Organizator go podał.

<span id="wo-04-4" class="anchor"></span>**WO-04-4** Zakładając, że
Wpłata Gracza ma status „W trakcie płatności”, gdy Organizator odwoła
Grę, wtedy płatność zostaje przerwana, a Gracz widzi informację, że nie
można jej dokończyć, bo Gra została odwołana.

<span id="wo-04-5" class="anchor"></span>**WO-04-5** Zakładając, że
niezalogowany Gracz jest w trakcie potwierdzania adresu e-mail, gdy
Organizator odwoła Grę, wtedy Gracz może dokończyć potwierdzenie adresu,
ale widzi informację, że nie może zapisać się na odwołaną Grę.

<span id="wo-04-6" class="anchor"></span>**WO-04-6** Zakładając, że Gra
została odwołana, gdy ktoś otworzy link do tej Gry, wtedy widzi
informację, że Gra została odwołana, bez możliwości zapisu.

**WO-04-7** Zakładając, że Gra została odwołana, gdy Organizator
spróbuje ją udostępnić, edytować albo cofnąć odwołanie, wtedy nie jest
to możliwe.

**WO-04-8** Zakładając, że Gra została odwołana, gdy Organizator albo
zapisany Gracz otworzy widok swoich Gier, wtedy Gra jest oznaczona jako
odwołana ([E-04](#e-04-informacje-o-grze-i-historia-gier)).

<span id="wo-04-9" class="anchor"></span>**WO-04-9** Zakładając, że Gra
już się rozpoczęła albo odbyła, gdy Organizator spróbuje ją odwołać,
wtedy odwołanie nie jest możliwe.

<span id="wo-04-10" class="anchor"></span>**WO-04-10** Zakładając, że
Gra ma płatność poza serwisem, a co najmniej jedna Wpłata ma status
„Czeka na potwierdzenie”, gdy Organizator odwołuje Grę, wtedy przed
zakończeniem odwołania potwierdza każdą z nich albo oznacza ją jako
„Niepotwierdzona” (decyzja [108](#d-108)).

<span id="wo-04-11" class="anchor"></span>**WO-04-11** Zakładając, że
Gra ma płatność poza serwisem, gdy Organizator ją odwoła, wtedy Wpłaty
„Potwierdzona” przechodzą do statusu „Do zwrotu”, a Organizator widzi,
komu ma oddać pieniądze poza serwisem; Wpłaty gotówką zostają „Do
zapłaty” (decyzje [94](#d-94), [110](#d-110)).

<span id="wo-04-12" class="anchor"></span>**WO-04-12** Zakładając, że
Gra ma płatność online, gdy Organizator ją odwoła, wtedy Gracze dostają
zwrot całej Wpłaty, a prowizja operatora płatności zapisuje się jako
zaległość Organizatora, potrącana z jego następnej Wypłaty (decyzje
[102](#d-102), [104](#d-104)).

### HU-05 Udostępnij Grę

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę udostępnić Grę, aby Gracze spoza
serwisu mogli się na nią zapisać.

**Scenariusz:** Po utworzeniu Gry Organizator może skopiować link do Gry
oraz gotową treść posta na Facebooka i opublikować je poza serwisem.
Osoba, która otworzy link, widzi Grę i może przejść do zapisu
([HU-15](#hu-15-zapisz-się-na-listę-gry)).

**Warunki odbioru:**

**WO-05-1** Gdy Organizator utworzy Grę, wtedy otrzymuje do skopiowania
link do Gry oraz treść posta zgodną z szablonem z opisu grupy,
zawierającą poziom, termin, Obiekt sportowy, Cenę, liczbę wolnych miejsc
i link.

**WO-05-2** Zakładając, że Gra jeszcze się nie rozpoczęła, a część
miejsc jest już zajęta, gdy Organizator ponownie wybierze udostępnienie
Gry, wtedy otrzymuje ten sam link, a treść posta podaje liczbę wolnych
miejsc z chwili kopiowania.

**WO-05-3** Zakładając, że Gra należy do Serii Gier, gdy powstanie
kolejna Gra z tej Serii, wtedy ma ona własny, unikalny link i własną
treść posta.

**WO-05-4** Gdy Gracz bez Konta otworzy link do Gry, wtedy bez logowania
widzi wszystkie informacje o Grze podane przez Organizatora, aktualną
liczbę wolnych miejsc i możliwość zapisu.

**WO-05-5** Zakładając, że osoba nie jest zapisana na Grę, gdy otworzy
link do Gry, wtedy widzi też, kto organizuje Grę i ile osób już się
zapisało, a przy płatności online także minimalną liczbę Graczy, jeśli
Organizator ją ustawił (decyzje [126](#d-126), [179](#d-179)).

**WO-05-6** Zakładając, że osoba nie jest zapisana na Grę, gdy otworzy
link do Gry, wtedy nie widzi imion Graczy z Listy Gry ani z Listy
rezerwowej, tylko ich liczbę (decyzja [125](#d-125)).

<span id="wo-05-7" class="anchor"></span>**WO-05-7** Gdy link do Gry
zostanie otwarty w przeglądarce wbudowanej w Messengera lub Facebooka,
wtedy strona Gry pokazuje te same informacje i możliwość zapisu co w
zwykłej przeglądarce.

Źródło szablonu posta: opis głównej grupy na Facebooku
([OB1](TeamUp-zalacznik-A.docx#ob1)). Treść posta nie zawiera wskazówek
wejścia na obiekt, bo są na stronie Gry, a posty na grupie ich nie
zawierają. Cena dla posiadaczy karty Multisport to opcjonalna cecha Gry
przy tworzeniu ([WO-01-12](#wo-01-12)); jeśli Organizator ją ustawi,
pojawia się też w poście.

### HU-06 Usuń Gracza z Listy Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę usunąć Gracza z Listy Gry, aby w
prowadzonej przeze mnie Grze grały osoby, z którymi da się dobrze
zagrać.

**Scenariusz:** Do rozpoczęcia Gry Organizator może usunąć Gracza z
Listy Gry, opcjonalnie podając powód. Zapis Gracza przechodzi do stanu
„Usunięty”, w Grze z płatnością online jego Wpłata trafia do zwrotu, a
zwolnione miejsce zajmuje pierwszy Gracz z Listy rezerwowej
([HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)). Usunięty Gracz nie
może ponownie zapisać się na tę Grę, ale może zapisywać się na kolejne
Gry z tej samej Serii. O usunięciu Gracz dowiaduje się w
[HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry).

**Warunki odbioru:**

**WO-06-1** Zakładając, że Gra jeszcze się nie rozpoczęła, gdy
Organizator usunie Gracza z Listy Gry, wtedy imię Gracza znika z Listy
Gry, a jego Zapis przechodzi do stanu „Usunięty”, który Organizator
widzi przy tym Graczu.

**WO-06-2** Zakładając, że Organizator usuwa Gracza z Listy Gry, gdy
poda powód albo go pominie, wtedy usunięcie jest możliwe w obu
przypadkach, a podany powód trafia do informacji dla Gracza
([HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry)).

**WO-06-3** Zakładając, że w Grze z płatnością online Wpłata Gracza ma
status „Opłacona”, gdy Organizator usunie go z Listy Gry, wtedy Wpłata
przechodzi do statusu „Do zwrotu”, także po Okresie zwrotu, a prowizję
operatora płatności potrąca się z Wypłaty tej Gry (decyzje [23](#d-23),
[104](#d-104)).

**WO-06-4** Zakładając, że w Grze z płatnością poza serwisem Wpłata
Gracza ma status „Potwierdzona”, gdy Organizator usunie go z Listy Gry,
wtedy Wpłata przechodzi do statusu „Do zwrotu” (decyzja [109](#d-109)).

**WO-06-5** Zakładając, że na Liście rezerwowej są Gracze, gdy
Organizator usunie Gracza z Listy Gry, wtedy zwolnione miejsce zajmuje
pierwszy Gracz z Listy rezerwowej
([HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)).

**WO-06-6** Zakładając, że Lista rezerwowa jest pusta, gdy Organizator
usunie Gracza z Listy Gry, wtedy liczba wolnych miejsc w Grze zwiększa
się o 1.

<span id="wo-06-7" class="anchor"></span>**WO-06-7** Zakładając, że
Gracz został usunięty z Listy Gry, gdy spróbuje ponownie zapisać się na
tę Grę z tym samym adresem e-mail, wtedy zapis nie jest możliwy, a Gracz
widzi informację, że Organizator usunął go z tej Gry.

**WO-06-8** Zakładając, że Gracz został usunięty z Gry należącej do
Serii Gier, gdy powstanie kolejna Gra z tej Serii, wtedy Gracz może się
na nią zapisać (decyzja [87](#d-87)).

**WO-06-9** Zakładając, że Gracz jest na Liście rezerwowej, gdy
Organizator przegląda zapisanych Graczy, wtedy przy tym Graczu nie ma
opcji usunięcia (decyzja [79](#d-79)).

**WO-06-10** Zakładając, że Gra już się rozpoczęła albo odbyła, gdy
Organizator przegląda Listę Gry, wtedy przy Graczach nie ma opcji
usunięcia (decyzja [88](#d-88)).

Ustalone 27.11: usunięcie jest możliwe tylko do rozpoczęcia Gry, bo
wtedy Wpłaty zamieniają się w Wypłatę (decyzje [67](#d-67) i
[88](#d-88)); tak samo działa odwołanie Gry (decyzja [41](#d-41)). Brak
ponownego zapisu dotyczy tylko tej Gry, nie całej Serii (decyzja
[87](#d-87)).

### HU-07 Dowiedz się o niepełnym składzie przed Grą

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę dowiedzieć się o niepełnym składzie
przed Grą, aby mieć czas na próbę skompletowania pełnego składu, zanim
Gra się rozpocznie.

**Scenariusz:** Jeśli Gra została utworzona co najmniej 3 dni przed jej
rozpoczęciem, a 24 godziny przed Grą na Liście Gry są wolne miejsca,
których nie zajął żaden Gracz z Listy rezerwowej, Organizator otrzymuje
wiadomość e-mail z przypomnieniem o niepełnym składzie. W ostatnich 24
godzinach przed Grą dostaje też wiadomość po każdym wypisaniu się
Gracza, jeśli zwolnionego miejsca nikt nie zajął. Wolne miejsca może
udostępnić tak samo jak po utworzeniu Gry
([HU-05](#hu-05-udostępnij-grę)).

**Warunki odbioru:**

**WO-07-1** Zakładając, że Gra została utworzona co najmniej 3 dni przed
jej rozpoczęciem, gdy 24 godziny przed Grą na Liście Gry są wolne
miejsca, których nie zajął żaden Gracz z Listy rezerwowej, wtedy w ciągu
3 minut Organizator otrzymuje wiadomość e-mail o niepełnym składzie.

**WO-07-2** Zakładając, że Organizator otrzymał wiadomość o niepełnym
składzie, gdy ją otworzy, wtedy wiadomość przypomina, że Gra ma niepełny
skład, a do jej rozpoczęcia zostały 24 godziny.

**WO-07-3** Zakładając, że Gra została utworzona mniej niż 3 dni przed
jej rozpoczęciem, gdy do Gry zostaną 24 godziny, wtedy Organizator nie
otrzymuje wiadomości, nawet jeśli skład jest niepełny.

**WO-07-4** Zakładając, że Lista Gry jest pełna, gdy do Gry zostaną 24
godziny, wtedy Organizator nie otrzymuje wiadomości.

**WO-07-5** Zakładając, że Gra została odwołana
([HU-04](#hu-04-odwołaj-grę)), gdy do jej planowanego rozpoczęcia
zostaną 24 godziny, wtedy Organizator nie otrzymuje wiadomości.

<span id="wo-07-6" class="anchor"></span>**WO-07-6** Zakładając, że Gra
została utworzona co najmniej 3 dni przed jej rozpoczęciem, a do Gry
zostało mniej niż 24 godziny, gdy Gracz z Listy Gry się wypisze, a jego
miejsca nie zajmie Gracz z Listy rezerwowej, wtedy w ciągu 3 minut
Organizator otrzymuje wiadomość e-mail o zwolnionym miejscu.

**WO-07-7** Zakładając, że do Gry zostało mniej niż 24 godziny, gdy
Gracz z Listy Gry się wypisze, a jego miejsce zajmie Gracz z Listy
rezerwowej ([HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)), wtedy
Organizator nie otrzymuje wiadomości.

**WO-07-8** Zakładając, że do Gry zostało mniej niż 24 godziny, gdy
Organizator usunie Gracza z Listy Gry
([HU-06](#hu-06-usuń-gracza-z-listy-gry)), wtedy Organizator nie
otrzymuje wiadomości o zwolnionym miejscu (decyzja [90](#d-90)).

**WO-07-9** Zakładając, że Gra należy do Serii Gier i została utworzona
co najmniej 3 dni przed jej rozpoczęciem, gdy 24 godziny przed Grą skład
jest niepełny, wtedy Organizator otrzymuje wiadomość niezależnie od
tego, kiedy włączono Serię (decyzja [91](#d-91)).

Ustalone 27–28.11 (decyzje [81](#d-81), [83](#d-83)–[85](#d-85),
[90](#d-90)–[92](#d-92)). Warunek o Liście rezerwowej uwzględnia Grę na
ustawienia (decyzja [80](#d-80)): rezerwowy, który czeka na inną
pozycję, nie zajmuje wolnego miejsca, więc skład jest niepełny mimo
niepustej Listy rezerwowej (decyzja [92](#d-92)). Wiadomości nie mają
osobnego skrótu do udostępniania, Organizator korzysta z
[HU-05](#hu-05-udostępnij-grę) (decyzja [83](#d-83)).

### Diagram przypadków użycia E-01

<img src="diagramy/diagram_przypadkow_uzycia_E-01.drawio.svg"
style="width:5.83333in;height:5.91302in" />

Rysunek 1. Diagram przypadków użycia E-01 „Tworzenie i prowadzenie Gry”

Plik źródłowy: diagram_przypadkow_uzycia_E-01.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-01

| Aktor         | Rodzaj                    | Historie (asocjacje)                                                                                                                                                                                                                                                                   |
|---------------|---------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Organizator   | Rola użytkownika          | [HU-01](#hu-01-dodaj-nową-grę), [HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze), [HU-03](#hu-03-włącz-serię-gier), [HU-04](#hu-04-odwołaj-grę), [HU-05](#hu-05-udostępnij-grę), [HU-06](#hu-06-usuń-gracza-z-listy-gry), [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą) |
| Serwis e-mail | Aktor zewnętrzny «system» | [HU-03](#hu-03-włącz-serię-gier) (wiadomość do Organizatora o nowej Grze z Serii), [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą) (wiadomość o niepełnym składzie i o zwolnionym miejscu)                                                                                  |

Gracza nie ma na tym diagramie: o zmianie Informacji dodatkowych, o
odwołaniu i o usunięciu dowiaduje się w
[HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry),
[HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry) i
[HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry)
([E-03](#e-03-zapis-na-grę)), które uruchamiają
[HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze),
[HU-04](#hu-04-odwołaj-grę) i [HU-06](#hu-06-usuń-gracza-z-listy-gry), a
link do Gry otwiera już w ramach
[HU-15](#hu-15-zapisz-się-na-listę-gry). Z tego samego powodu Serwis
e-mail nie jest połączony z
[HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze),
[HU-04](#hu-04-odwołaj-grę) ani [HU-06](#hu-06-usuń-gracza-z-listy-gry).
Zwrot Wpłat po odwołaniu i po usunięciu oraz podłączenie Rachunku do
Wypłat należą do [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu),
więc Operatora płatności też tu nie ma.
[E-01](#e-01-tworzenie-i-prowadzenie-gry) nie ma relacji «extend»: Serię
Gier ([HU-03](#hu-03-włącz-serię-gier)) można włączyć przy tworzeniu Gry
albo później, więc nie jest wariantem [HU-01](#hu-01-dodaj-nową-grę).

## E-02 Zbiórka pieniędzy za wynajem obiektu

Kolumna „Materiał do historii” zbiera decyzje, z których powstały
scenariusze i warunki odbioru. Priorytety według decyzji [9](#d-9):
płatność poza serwisem – wysoki, płatność online – średni lub niski.

| Kod                                                            | Tytuł                                           | Priorytet | Materiał do historii                                                                                                                                                                                                                                                                                                                                                                       |
|----------------------------------------------------------------|-------------------------------------------------|-----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [HU-08](#hu-08-zobacz-kto-zapłacił)                            | Zobacz, kto zapłacił                            | wysoki    | Organizator widzi przy Liście Gry status i sposób płatności każdej Wpłaty, w obu trybach. Statusy poza serwisem: Do zapłaty, Czeka na potwierdzenie, Potwierdzona, Niepotwierdzona, Do zwrotu (decyzja [103](#d-103)). Po odwołaniu albo wypisaniu w Okresie zwrotu potwierdzona Wpłata ma status „Do zwrotu” – Organizator wie, komu oddać pieniądze poza serwisem (decyzja [94](#d-94)). |
| [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz) | Dowiedz się, kiedy i jak dużą Wypłatę otrzymasz | średni    | Wypłata powstaje przy rozpoczęciu Gry: suma Wpłat minus Nadwyżka (decyzje [67](#d-67), [68](#d-68)). Przelew 1 dzień po Grze; do 2 dni, gdy czeka Zgłoszenie „Gra się nie odbyła” (54, 72, 74). Zawieszenie przez Sprawę opisuje [E-06](#e-06-granie-z-wiarygodnymi-ludźmi) (97). Organizator widzi potrącenia prowizji i zaległości (104) oraz dowiaduje się o nieudanym przelewie (99).  |
| [HU-10](#hu-10-podłącz-rachunek-do-wypłat)                     | Podłącz Rachunek do Wypłat                      | średni    | Bez podłączonego Rachunku do Wypłat Organizator nie wybierze płatności online ([WO-01-9](#wo-01-9)). Operator: Stripe Connect.                                                                                                                                                                                                                                                             |
| [HU-11](#hu-11-potwierdź-wpłatę)                               | Potwierdź Wpłatę                                | wysoki    | Organizator zmienia Wpłatę „Czeka na potwierdzenie” na „Potwierdzona” albo „Niepotwierdzona”, gdy pieniądze nie doszły (decyzja [103](#d-103)).                                                                                                                                                                                                                                            |
| [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną)                     | Oznacz Wpłatę jako wysłaną (Gracz)              | wysoki    | Numer do BLIK-a widzi tylko zapisany Gracz (93). Gracz zaznacza „Wysłałem” → „Czeka na potwierdzenie”; po „Niepotwierdzona” może zaznaczyć ponownie. Zmiana sposobu płatności tylko w statusie „Do zapłaty”, do rozpoczęcia Gry (103, 151).                                                                                                                                                |
| [HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki)                 | Dowiedz się o zwrocie Nadwyżki (Gracz)          | średni    | O Nadwyżce dowiaduje się tylko Gracz (98); Nadwyżka jest dzielona równo między Wpłaty przy rozpoczęciu Gry (68). Tylko przy płatności online (179).                                                                                                                                                                                                                                        |
| [HU-14](#hu-14-włącz-rozliczenie-miesięczne)                   | Włącz Rozliczenie miesięczne                    | niski     | Dotyczy Serii Gier (101). Druga iteracja: w tej wersji ma tylko treść.                                                                                                                                                                                                                                                                                                                     |

### HU-08 Zobacz, kto zapłacił

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę zobaczyć, kto zapłacił, aby wiedzieć,
od kogo mam jeszcze odebrać pieniądze, komu przypomnieć o zapłacie i
komu je oddać.

**Scenariusz:** Organizator po wejściu w Grę widzi przy każdym Graczu
status jego Wpłaty, a w Grze z płatnością poza serwisem także sposób
płatności (BLIK albo gotówka). Widzi też Wpłaty Graczy wypisanych i
usuniętych, bo od ich statusu zależy, komu oddać pieniądze.

**Warunki odbioru:**

**WO-08-1** Zakładając, że Gra ma płatność poza serwisem, gdy
Organizator wejdzie w Grę, wtedy przy każdym Graczu z Listy Gry widzi
sposób płatności i status Wpłaty.

**WO-08-2** Zakładając, że Gracz z Listy Gry płaci gotówką, gdy
Organizator wejdzie w Grę, wtedy przy tym Graczu widzi sposób płatności
„gotówka” i status „Do zapłaty”, czyli wie, że rozliczy się z nim na
miejscu (decyzja [110](#d-110)).

**WO-08-3** Zakładając, że Gra ma płatność poza serwisem, a Gracz z
potwierdzoną Wpłatą wypisał się w Okresie zwrotu albo został usunięty,
gdy Organizator wejdzie w Grę, wtedy widzi tego Gracza wśród wypisanych
albo usuniętych ze statusem Wpłaty „Do zwrotu” (decyzje [94](#d-94),
[109](#d-109)).

**WO-08-4** Zakładając, że Gra z płatnością poza serwisem została
odwołana, gdy Organizator wejdzie w Grę, wtedy Gracze z potwierdzoną
Wpłatą mają status „Do zwrotu”, a Gracze płacący gotówką zostają ze
statusem „Do zapłaty” (decyzje [94](#d-94), [108](#d-108)).

**WO-08-5** Zakładając, że Gra ma płatność online, gdy Organizator
wejdzie w Grę, wtedy przy Graczach wypisanych i usuniętych widzi, czy
ich Wpłata zostaje u niego („Opłacona”), czy wraca do Gracza („Do
zwrotu” albo „Zwrócona”) (decyzje [21](#d-21), [36](#d-36)).

**WO-08-6** Zakładając, że Gra z płatnością online została odwołana, gdy
Organizator wejdzie w Grę, wtedy widzi przy Graczach status „Do zwrotu”
albo „Zwrócona”, a zwrot odbywa się bez jego udziału (decyzja
[38](#d-38)).

Przy płatności online każdy Gracz na Liście Gry ma Wpłatę „Opłacona”, bo
Wpłata jest warunkiem miejsca (decyzja [12](#d-12)); dlatego warunki
online dotyczą wypisanych, usuniętych i odwołanej Gry. Potwierdzanie
Wpłat opisuje [HU-11](#hu-11-potwierdź-wpłatę), a zaznaczanie „Wysłałem”
– [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną).

### HU-09 Dowiedz się, kiedy i jak dużą Wypłatę otrzymasz

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę dowiedzieć się, kiedy i jak dużą
Wypłatę otrzymam, aby wiedzieć, co dzieje się z moimi pieniędzmi i na
jakich warunkach.

**Scenariusz:** W Grze z płatnością online Organizator już przy jej
tworzeniu dowiaduje się, kiedy i na jakich warunkach zostanie zlecona
Wypłata. Przed rozpoczęciem Gry widzi, ile zebrano w stosunku do kosztu
wynajmu obiektu i kiedy Wypłata zostanie zlecona, a od rozpoczęcia Gry
także stan i kwotę Wypłaty.

**Warunki odbioru:**

**WO-09-1** Zakładając, że Organizator tworzy Grę, gdy wybierze płatność
online, wtedy widzi informację, że Wypłata zostanie zlecona 24 godziny
po rozpoczęciu Gry, a jeśli ktoś zgłosi, że Gra się nie odbyła –
najpóźniej 48 godzin po rozpoczęciu, chyba że Administrator otworzy
Sprawę.

**WO-09-2** Zakładając, że Gra z płatnością online jeszcze się nie
rozpoczęła, gdy Organizator wejdzie w Grę, wtedy widzi sumę
dotychczasowych Wpłat w stosunku do kosztu wynajmu obiektu (np.
„Wypłata: 50 / 120 zł”), planowany termin zlecenia Wypłaty i informację,
że Zgłoszenie może go wydłużyć.

**WO-09-3** Zakładając, że Gra z płatnością online się rozpoczęła, gdy
Organizator wejdzie w Grę, wtedy widzi stan Wypłaty i jej kwotę: sumę
Wpłat pomniejszoną o Nadwyżkę zwracaną Graczom oraz o potrącenia
prowizji i zaległości (decyzje [67](#d-67), [68](#d-68), [104](#d-104)).

<span id="wo-09-4" class="anchor"></span>**WO-09-4** Zakładając, że 24
godziny po rozpoczęciu Gry nie czeka żadne Zgłoszenie z powodem „Gra się
nie odbyła” w stanie „Wysłane”, gdy minie ten czas, wtedy Wypłata
zostaje zlecona, a Organizator widzi stan „W trakcie realizacji”.

<span id="wo-09-5" class="anchor"></span>**WO-09-5** Zakładając, że 24
godziny po rozpoczęciu Gry czeka Zgłoszenie z powodem „Gra się nie
odbyła”, gdy Administrator je odrzuci albo Gracz je wycofa, wtedy
Wypłata zostaje zlecona od razu, a bez rozpatrzenia najpóźniej 48 godzin
po rozpoczęciu Gry, jeśli Administrator nie otworzy Sprawy (decyzje
[72](#d-72), [74](#d-74)).

**WO-09-6** Gdy Administrator otworzy Sprawę dotyczącą Gry, wtedy
Organizator widzi, że Wypłata jest zawieszona, a o tym, czy, kiedy i w
jakiej kwocie zostanie zlecona, dowie się z rozstrzygnięcia Sprawy
(decyzje [70](#d-70), [97](#d-97)).

**WO-09-7** Zakładając, że Wypłata została zlecona, gdy operator
płatności potwierdzi przelew, wtedy Organizator widzi stan
„Zrealizowana”.

<span id="wo-09-8" class="anchor"></span>**WO-09-8** Zakładając, że
Wypłata została zlecona, gdy przelew się nie uda, wtedy Organizator
otrzymuje wiadomość e-mail i widzi, że Wypłata czeka na wyjaśnienie
(decyzja [99](#d-99)).

**WO-09-9** Zakładając, że Gra z płatnością online ma koszt wynajmu
obiektu 200 zł i minimalną liczbę Graczy 8, Organizator gra, a przy
rozpoczęciu Gry na Liście Gry jest 10 osób razem z nim, gdy Gra się
rozpocznie, wtedy 9 Graczy dostaje po 5 zł zwrotu Nadwyżki, a Wypłata
wynosi 180 zł (decyzja [152](#d-152)).

Czas jest liczony od rozpoczęcia Gry (decyzja [112](#d-112)). Gdy
Organizator gra, Wypłata to koszt wynajmu obiektu pomniejszony o jego
udział, a Nadwyżka wraca tylko do Graczy (decyzja [152](#d-152)). Czas
od zlecenia Wypłaty do pojawienia się pieniędzy na rachunku bankowym
Organizatora zależy od operatora płatności.

### HU-10 Podłącz Rachunek do Wypłat

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę podłączyć Rachunek do Wypłat, aby móc
otrzymywać Wypłaty na swój rachunek bankowy.

**Scenariusz:** Organizator podłącza Rachunek do Wypłat, podając
operatorowi płatności dane osobowe i numer rachunku bankowego. Po
pozytywnej weryfikacji u operatora może tworzyć Gry z płatnością online
i otrzymywać Wypłaty na swój rachunek bankowy.

**Warunki odbioru:**

**WO-10-1** Zakładając, że Organizator nie ma podłączonego Rachunku do
Wypłat, gdy przy tworzeniu Gry wybierze płatność online, wtedy jest
proszony o podłączenie Rachunku do Wypłat ([WO-01-9](#wo-01-9)).

**WO-10-2** Zakładając, że Organizator rozpoczyna podłączanie Rachunku
do Wypłat, gdy przechodzi do operatora płatności, wtedy najpierw widzi
warunki Wypłaty: zlecenie 24 godziny po rozpoczęciu Gry, najpóźniej 48
godzin, gdy ktoś zgłosi, że Gra się nie odbyła, oraz potrącanie prowizji
przy usunięciu Gracza i odwołaniu Gry (decyzje [104](#d-104),
[112](#d-112)).

<span id="wo-10-3" class="anchor"></span>**WO-10-3** Zakładając, że
Organizator przekazał dane operatorowi płatności, gdy weryfikacja
jeszcze trwa, wtedy widzi, że Rachunek do Wypłat jest w trakcie
weryfikacji, a przy płatności online informację, że nie może jej wybrać
do zakończenia weryfikacji (decyzja [113](#d-113)).

<span id="wo-10-4" class="anchor"></span>**WO-10-4** Zakładając, że
Rachunek do Wypłat zostało zweryfikowane, gdy Organizator tworzy Grę,
wtedy może wybrać płatność online.

<span id="wo-10-5" class="anchor"></span>**WO-10-5** Zakładając, że
Organizator ma Wypłatę w stanie „Czeka na realizację”, „Zawieszona” albo
„W trakcie realizacji”, gdy spróbuje odłączyć albo zmienić Rachunek do
Wypłat, wtedy nie jest to możliwe (decyzja [114](#d-114)).

<span id="wo-10-6" class="anchor"></span>**WO-10-6** Zakładając, że
weryfikacja Rachunku do Wypłat u operatora płatności się nie powiodła,
gdy Organizator otworzy ustawienia Rachunku do Wypłat, wtedy widzi, że
weryfikacja się nie powiodła, i może spróbować ponownie (decyzja
[154](#d-154)).

### HU-11 Potwierdź Wpłatę

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę potwierdzić Wpłatę, aby wiedzieć, od
kogo dostałem już pieniądze, i poinformować Gracza, że jego płatność
doszła.

**Scenariusz:** W Grze z płatnością poza serwisem Organizator sprawdza,
czy płatność BLIK-iem doszła, i potwierdza Wpłatę albo oznacza ją jako
niepotwierdzoną. Może potwierdzić Wpłatę w każdej chwili, także gdy
Gracz nie zaznaczył „Wysłałem”, gdy się wypisał albo gdy Gra już się
rozpoczęła. O zaznaczeniu „Wysłałem” Organizator nie dostaje wiadomości
– sprawdza statusy w aplikacji ([HU-08](#hu-08-zobacz-kto-zapłacił)).

**Warunki odbioru:**

**WO-11-1** Zakładając, że Wpłata Gracza ma status „Czeka na
potwierdzenie”, gdy Organizator ją potwierdzi, wtedy status zmienia się
na „Potwierdzona”, a Gracz widzi go w aplikacji.

<span id="wo-11-2" class="anchor"></span>**WO-11-2** Zakładając, że
Wpłata Gracza ma status „Czeka na potwierdzenie”, gdy Organizator
oznaczy ją jako niepotwierdzoną, wtedy status zmienia się na
„Niepotwierdzona”, a Gracz w ciągu 3 minut otrzymuje wiadomość e-mail,
że Organizator nie otrzymał jego płatności (decyzja [115](#d-115)).

<span id="wo-11-3" class="anchor"></span>**WO-11-3** Zakładając, że
Gracz zapłacił BLIK-iem, ale nie zaznaczył „Wysłałem” (status „Do
zapłaty” albo „Niepotwierdzona”), gdy Organizator potwierdzi Wpłatę,
wtedy status zmienia się na „Potwierdzona” (decyzja [116](#d-116)).

**WO-11-4** Zakładając, że Gracz wypisał się w Okresie zwrotu przed
potwierdzeniem Wpłaty, gdy Organizator potwierdzi jego Wpłatę, wtedy
status zmienia się na „Do zwrotu” (decyzje [94](#d-94), [116](#d-116)).

**WO-11-5** Zakładając, że Gra już się rozpoczęła, gdy Organizator
potwierdzi Wpłatę (np. BLIK wysłany na miejscu), wtedy status zmienia
się na „Potwierdzona” (decyzja [116](#d-116)).

<span id="wo-11-6" class="anchor"></span>**WO-11-6** Gdy Organizator
potwierdza Wpłatę, wtedy robi to świadomym gestem (np. przesunięciem
suwaka), a nie pojedynczym kliknięciem (decyzja [117](#d-117)).

**WO-11-7** Zakładając, że Organizator potwierdził albo odrzucił Wpłatę
przez pomyłkę, gdy cofnie tę zmianę, wtedy Wpłata wraca do poprzedniego
statusu (decyzja [117](#d-117)).

**WO-11-8** Zakładając, że w Grze są Wpłaty „Czeka na potwierdzenie”,
gdy Organizator odwołuje Grę, wtedy najpierw rozstrzyga każdą z nich
([HU-04](#hu-04-odwołaj-grę), decyzja [108](#d-108)).

Zaznaczanie „Wysłałem” przez Gracza opisuje
[HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną).

### HU-12 Oznacz Wpłatę jako wysłaną

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę oznaczyć Wpłatę jako wysłaną, aby
poinformować Organizatora, że zapłaciłem, i dowiedzieć się, czy do niego
dotarła.

**Scenariusz:** W Grze z płatnością poza serwisem Gracz, który jest na
Liście Gry, widzi kwotę i dane do przelewu podane przez Organizatora. Po
wysłaniu BLIK-a zaznacza „Wysłałem”, a Wpłata czeka na potwierdzenie
Organizatora ([HU-11](#hu-11-potwierdź-wpłatę)). Dopóki Organizator nie
zareaguje, Gracz może cofnąć zaznaczenie, a w statusie „Do zapłaty” może
zmienić sposób płatności.

**Warunki odbioru:**

<span id="wo-12-1" class="anchor"></span>**WO-12-1** Zakładając, że Gra
ma płatność poza serwisem, a Gracz jest na Liście Gry, gdy wejdzie w
Grę, wtedy widzi kwotę, dane do przelewu podane przez Organizatora, np.
numer do BLIK-a (decyzje [93](#d-93), [119](#d-119)).

**WO-12-2** Zakładając, że Gracz jest na Liście rezerwowej albo nie jest
zapisany na Grę, gdy wejdzie w Grę, wtedy nie widzi danych do przelewu
(decyzje [93](#d-93), [120](#d-120)).

<span id="wo-12-3" class="anchor"></span>**WO-12-3** Zakładając, że
Gracz płaci BLIK-iem, a jego Wpłata ma status „Do zapłaty”, gdy zaznaczy
„Wysłałem”, wtedy status zmienia się na „Czeka na potwierdzenie” i Gracz
to widzi.

**WO-12-4** Zakładając, że Wpłata Gracza ma status „Czeka na
potwierdzenie”, gdy Gracz cofnie zaznaczenie „Wysłałem”, wtedy Wpłata
wraca do poprzedniego statusu (decyzja [121](#d-121)).

<span id="wo-12-5" class="anchor"></span>**WO-12-5** Zakładając, że
Organizator oznaczył Wpłatę jako „Niepotwierdzona”, a Gracz dostał o tym
wiadomość e-mail ([HU-11](#hu-11-potwierdź-wpłatę)), gdy Gracz ponownie
zaznaczy „Wysłałem”, wtedy status zmienia się na „Czeka na
potwierdzenie” (decyzja [103](#d-103)).

**WO-12-6** Zakładając, że Gracz wybrał gotówkę, gdy wejdzie w Grę,
wtedy nie ma opcji zaznaczenia „Wysłałem”, a widzi informację, że
rozliczy się z Organizatorem na miejscu (decyzje [110](#d-110),
[118](#d-118)).

**WO-12-7** Zakładając, że Wpłata ma status „Do zapłaty”, a Organizator
dopuścił gotówkę, gdy Gracz zmieni sposób płatności przed rozpoczęciem
Gry, wtedy nowy sposób płatności widzi Organizator (decyzje
[103](#d-103), [151](#d-151)).

**WO-12-8** Zakładając, że Wpłata ma status „Czeka na potwierdzenie”
albo „Potwierdzona”, gdy Gracz spróbuje zmienić sposób płatności, wtedy
nie jest to możliwe (decyzja [103](#d-103)).

Potwierdzanie Wpłaty i oznaczanie jej jako niepotwierdzonej opisuje
[HU-11](#hu-11-potwierdź-wpłatę). Wybór sposobu płatności przy zapisie
to warunki [WO-15-6](#wo-15-6) i [WO-15-7](#wo-15-7) (decyzja
[100](#d-100)).

### HU-13 Dowiedz się o zwrocie Nadwyżki

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o zwrocie Nadwyżki, aby
wiedzieć, że zapłacę tylko tyle, ile rzeczywiście muszę.

**Scenariusz:** W Grze z płatnością online i minimalną liczbą Graczy
Cena jest liczona od minimum. Jeśli przy rozpoczęciu Gry na Liście Gry
jest więcej Graczy niż minimum, Nadwyżka jest dzielona równo między
Wpłaty i wraca do Graczy. Gracz widzi zwróconą kwotę po wejściu w
zakończoną Grę. Przy płatności poza serwisem Nadwyżki nie ma, bo Cena
jest stała (decyzja [179](#d-179)).

**Warunki odbioru:**

**WO-13-1** Zakładając, że Gra z płatnością online ma koszt wynajmu
obiektu 200 zł i minimalną liczbę Graczy 8, a przy rozpoczęciu Gry na
Liście Gry jest 10 Graczy, gdy Gra się rozpocznie, wtedy Wpłata każdego
z nich przechodzi do statusu „Do zwrotu” z kwotą do zwrotu 5 zł (25 zł
minus 20 zł), a po zwrocie do „Zwrócona” (decyzje [68](#d-68),
[69](#d-69)).

**WO-13-2** Zakładając, że Gracz dostał zwrot Nadwyżki, gdy wejdzie w
zakończoną Grę, wtedy widzi zwróconą kwotę i ostateczną Cenę, jaką
zapłacił.

**WO-13-3** Zakładając, że przy rozpoczęciu Gry na Liście Gry jest
dokładnie minimalna liczba Graczy albo Gra nie ma minimum, gdy Gracz
wejdzie w zakończoną Grę, wtedy widzi, że Nadwyżki nie było, a jego
Wpłata zostaje „Opłacona”.

**WO-13-4** Zakładając, że zwrot Nadwyżki został zlecony, gdy operator
płatności go zrealizuje, wtedy Gracz otrzymuje całą kwotę Nadwyżki, bez
potrącenia prowizji (decyzja [122](#d-122)).

**WO-13-5** Zakładając, że Gra ma płatność poza serwisem, koszt wynajmu
obiektu 400 zł i limit miejsc 12, gdy zapisany Gracz wejdzie w Grę,
przed jej rozpoczęciem albo po nim, wtedy widzi Cenę 33,34 zł, tę samą
przy każdej liczbie zapisanych. Gracz, który zapisał się z kartą
Multisport, zawsze widzi Cenę dla posiadaczy karty (decyzje
[161](#d-161), [179](#d-179)).

Organizator nie widzi zwrotu Nadwyżki, tylko kwotę swojej Wypłaty
(decyzja [98](#d-98),
[HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz)).
Informację przed zapisem, że Składka może się zmniejszyć, opisuje
[WO-01-4](#wo-01-4).

### HU-14 Włącz Rozliczenie miesięczne

**Priorytet:** niski · **Autor:** Rayan Sulik · **Status:** druga
iteracja

**Treść:** Jako Organizator chcę rozliczać się miesięcznie z Graczami,
aby nie pilnować co tydzień, kto zapłacił, tylko robić to raz na miesiąc
na bazie podsumowania.

Dotyczy Serii Gier (decyzja [101](#d-101)). Scenariusz i warunki odbioru
zostaną dopisane w drugiej iteracji.

### Diagram przypadków użycia E-02

<img src="diagramy/diagram_przypadkow_uzycia_E-02.drawio.svg"
style="width:5.83333in;height:5.44025in" />

Rysunek 2. Diagram przypadków użycia E-02 „Zbiórka pieniędzy za wynajem
obiektu”

Plik źródłowy: diagram_przypadkow_uzycia_E-02.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-02

| Aktor              | Rodzaj                    | Historie (asocjacje)                                                                                                                                                                                                                                                   |
|--------------------|---------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Organizator        | Rola użytkownika          | [HU-08](#hu-08-zobacz-kto-zapłacił), [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz), [HU-10](#hu-10-podłącz-rachunek-do-wypłat), [HU-11](#hu-11-potwierdź-wpłatę), [HU-14](#hu-14-włącz-rozliczenie-miesięczne)                                        |
| Gracz              | Rola użytkownika          | [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną), [HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki)                                                                                                                                                                             |
| Operator płatności | Aktor zewnętrzny «system» | [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz) (zlecenie i potwierdzenie przelewu Wypłaty), [HU-10](#hu-10-podłącz-rachunek-do-wypłat) (podłączenie i weryfikacja Rachunku do Wypłat), [HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki) (zwrot Nadwyżki) |
| Serwis e-mail      | Aktor zewnętrzny «system» | [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz) (wiadomość o nieudanym przelewie Wypłaty), [HU-11](#hu-11-potwierdź-wpłatę) (wiadomość do Gracza o niepotwierdzonej Wpłacie)                                                                            |

Gracz nie jest połączony z [HU-11](#hu-11-potwierdź-wpłatę): wiadomość o
niepotwierdzonej Wpłacie dostarcza Serwis e-mail, a Gracz reaguje na nią
w [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną) ([WO-12-5](#wo-12-5)).
[HU-08](#hu-08-zobacz-kto-zapłacił) nie ma asocjacji z Systemem
płatności, bo Organizator widzi statusy Wpłat zapisane w aplikacji.
Zlecenie Wypłaty 24 godziny po rozpoczęciu Gry uruchamia upływ czasu, a
nie osoba; tak jak przy
[HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą) w
[E-01](#e-01-tworzenie-i-prowadzenie-gry) diagram nie ma osobnego aktora
„Czas”. [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu) nie ma
relacji «extend»: [HU-10](#hu-10-podłącz-rachunek-do-wypłat) może się
zacząć przy tworzeniu Gry ([WO-01-9](#wo-01-9)), ale Organizator może
podłączyć Rachunek do Wypłat także wcześniej, więc nie jest wariantem
[HU-01](#hu-01-dodaj-nową-grę) (tak jak [HU-03](#hu-03-włącz-serię-gier)
w [E-01](#e-01-tworzenie-i-prowadzenie-gry)), a
[HU-01](#hu-01-dodaj-nową-grę) i tak należy do diagramu
[E-01](#e-01-tworzenie-i-prowadzenie-gry). Asocjacje
[HU-14](#hu-14-włącz-rozliczenie-miesięczne) zostaną uzupełnione razem z
jej scenariuszem w drugiej iteracji.

## E-03 Zapis na Grę

| Kod                                                              | Tytuł                                             | Rozszerza «extend»                      | Warunek rozszerzenia                       | Priorytet |
|------------------------------------------------------------------|---------------------------------------------------|-----------------------------------------|--------------------------------------------|-----------|
| [HU-15](#hu-15-zapisz-się-na-listę-gry)                          | Zapisz się na Listę Gry                           | –                                       | –                                          | wysoki    |
| [HU-16](#hu-16-zapisz-się-na-listę-rezerwową)                    | Zapisz się na Listę rezerwową                     | [HU-15](#hu-15-zapisz-się-na-listę-gry) | {brak wolnych miejsc}                      | wysoki    |
| HU-17                                                            | Zapisz się na konkretną Pozycję w Grze            | [HU-15](#hu-15-zapisz-się-na-listę-gry) | {Gra na ustawienia}                        | niski     |
| HU-18                                                            | Zapisz się na Listę rezerwową z konkretną Pozycją | HU-17                                   | {brak wolnego miejsca na wybranej Pozycji} | niski     |
| [HU-19](#hu-19-wypisz-się-z-listy-gry)                           | Wypisz się z Listy Gry                            | –                                       | –                                          | wysoki    |
| [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej)                    | Wypisz się z Listy rezerwowej                     | –                                       | –                                          | wysoki    |
| [HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)               | Dowiedz się o awansie na Listę Gry                | –                                       | –                                          | wysoki    |
| [HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry)              | Dowiedz się o usunięciu z Listy Gry               | –                                       | –                                          | wysoki    |
| [HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry)                      | Dowiedz się o odwołaniu Gry                       | –                                       | –                                          | wysoki    |
| [HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry) | Dowiedz się o zmianie Informacji dodatkowych Gry  | –                                       | –                                          | średni    |
| [HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)          | Poproś o powiadomienie o wolnym miejscu           | [HU-15](#hu-15-zapisz-się-na-listę-gry) | {brak wolnych miejsc}                      | średni    |

- **HU-17 i HU-18** (Gra na ustawienia) należą do drugiej iteracji
  (decyzja [159](#d-159)).
  [HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry) opiera się na
  [HU-06](#hu-06-usuń-gracza-z-listy-gry)
  ([E-01](#e-01-tworzenie-i-prowadzenie-gry)), w której Organizator
  usuwa Gracza.
- [HU-19](#hu-19-wypisz-się-z-listy-gry) **i**
  [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej) **są osobno**, bo
  wypisanie z Listy Gry może nieść koszt późnej rezygnacji, a wypisanie
  z Listy rezerwowej nie zobowiązuje (decyzja [25](#d-25)).

### HU-15 Zapisz się na Listę Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę zapisać się na Listę Gry, aby mieć pewność,
że wezmę udział w Grze.

**Scenariusz:** Gracz wpisuje się na Listę Gry. Jeśli jest zalogowany, a
Gra nie ma płatności online, miejsce staje się jego od razu; w
przeciwnym razie miejsce jest dla niego trzymane, dopóki nie potwierdzi
adresu e-mail lub nie zapłaci. Po spełnieniu warunków Lista Gry pokazuje
jego imię.

**Warunki odbioru:**

<span id="wo-15-1" class="anchor"></span>**WO-15-1** Zakładając, że w
Grze są wolne miejsca, gdy zalogowany Gracz zapisze się na Grę bez
płatności online, wtedy jego imię pojawia się na Liście Gry, a liczba
wolnych miejsc zmniejsza się o 1.

<span id="wo-15-2" class="anchor"></span>**WO-15-2** Zakładając, że w
Grze są wolne miejsca, gdy niezalogowany Gracz albo Gracz zapisujący się
na Grę z płatnością online zapisze się na Grę, wtedy liczba wolnych
miejsc zmniejsza się o 1, a Lista Gry pokazuje „1 osoba w trakcie
zapisu” zamiast jego imienia.

**WO-15-3** Zakładając, że miejsce jest trzymane dla niezalogowanego
Gracza, gdy Gracz potwierdzi adres e-mail w ciągu 2 minut, wtedy jego
imię pojawia się na Liście Gry.

**WO-15-4** Zakładając, że miejsce jest trzymane w Grze z płatnością
online, gdy Gracz zapłaci w ciągu 2 minut, wtedy jego imię pojawia się
na Liście Gry.

<span id="wo-15-5" class="anchor"></span>**WO-15-5** Zakładając, że
miejsce jest trzymane dla Gracza, gdy w ciągu 2 minut nie potwierdzi on
adresu e-mail lub nie zapłaci, wtedy jego Zapis jest usuwany, a liczba
wolnych miejsc zwiększa się o 1.

<span id="wo-15-6" class="anchor"></span>**WO-15-6** Zakładając, że Gra
ma płatność poza serwisem, a Organizator dopuścił gotówkę, gdy Gracz
zapisuje się na Grę, wtedy wybiera sposób płatności: BLIK albo gotówka
(decyzje [93](#d-93), [100](#d-100)).

<span id="wo-15-7" class="anchor"></span>**WO-15-7** Zakładając, że Gra
ma płatność poza serwisem, a Organizator nie dopuścił gotówki, gdy Gracz
zapisuje się na Grę, wtedy jego sposobem płatności jest BLIK, bez wyboru
(decyzja [93](#d-93)).

**WO-15-8** Zakładając, że Gra ma Cenę dla posiadaczy karty Multisport,
gdy Gracz przy zapisie zaznaczy, że ma kartę, wtedy jego Wpłata ma Cenę
dla posiadaczy karty (przy płatności online powiększoną o prowizję
operatora płatności), a Organizator widzi przy Liście Gry, że Gracz
zapisał się z kartą (decyzja [161](#d-161)).

### HU-16 Zapisz się na Listę rezerwową

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana · **Rozszerza:** [HU-15](#hu-15-zapisz-się-na-listę-gry),
warunek {brak wolnych miejsc}

**Treść:** Jako Gracz chcę zapisać się na Listę rezerwową, aby przy
zwolnieniu się miejsca na Liście Gry od razu to miejsce zająć.

**Scenariusz:** Gracz wpisuje się na Listę rezerwową. Jeśli jest
zalogowany, a Gra nie ma płatności online, jego Zapis od razu trafia na
Listę rezerwową; w przeciwnym razie Zapis jest trzymany, dopóki Gracz
nie potwierdzi adresu e-mail lub nie zapłaci. Po spełnieniu warunków
Lista rezerwowa pokazuje jego imię i numer w kolejce.

**Warunki odbioru:**

**WO-16-1** Zakładając, że Gra bez płatności online nie ma wolnych
miejsc, a na Liście rezerwowej są 2 osoby, gdy zalogowany Gracz zapisze
się na Listę rezerwową, wtedy jego imię pojawia się na Liście rezerwowej
jako 3. w kolejce.

**WO-16-2** Zakładając, że Gra nie ma wolnych miejsc, a na Liście
rezerwowej są 2 osoby, gdy niezalogowany Gracz albo Gracz zapisujący się
na Grę z płatnością online zapisze się na Listę rezerwową, wtedy Lista
rezerwowa pokazuje „1 osoba w trakcie zapisu” zamiast jego imienia.

**WO-16-3** Zakładając, że Zapis niezalogowanego Gracza jest w stanie
„Zapisany tymczasowo na Liście rezerwowej”, gdy Gracz potwierdzi adres
e-mail w ciągu 2 minut, wtedy jego imię pojawia się na Liście
rezerwowej.

**WO-16-4** Zakładając, że Zapis Gracza w Grze z płatnością online jest
w stanie „Zapisany tymczasowo na Liście rezerwowej”, gdy Gracz zapłaci w
ciągu 2 minut, wtedy jego imię pojawia się na Liście rezerwowej.

<span id="wo-16-5" class="anchor"></span>**WO-16-5** Zakładając, że
Zapis Gracza jest w stanie „Zapisany tymczasowo na Liście rezerwowej”, a
za nim w kolejce są inni Gracze, gdy w ciągu 2 minut nie potwierdzi on
adresu e-mail lub nie zapłaci, wtedy jego Zapis jest usuwany, a Gracze
za nim przesuwają się o jeden numer w kolejce.

<span id="wo-16-6" class="anchor"></span>**WO-16-6** Zakładając, że
Gracz jest pierwszy w kolejce na Liście rezerwowej, gdy zwolni się
miejsce na Liście Gry, wtedy imię Gracza pojawia się na Liście Gry i
znika z Listy rezerwowej, a pozostali Gracze przesuwają się o jeden
numer w kolejce.

<span id="wo-16-7" class="anchor"></span>**WO-16-7** Zakładając, że
Gracz na Liście rezerwowej zapłacił, gdy Gra się rozpocznie, a on nie
awansuje na Listę Gry, wtedy jego Wpłata jest mu zwracana.

<span id="wo-16-8" class="anchor"></span>**WO-16-8** Zakładając, że Gra
nie ma wolnych miejsc, gdy Gracz zamierza zapisać się na Listę
rezerwową, wtedy przed zapisem widzi Okres zwrotu Gry, informację, że po
zwolnieniu się miejsca awansuje na Listę Gry automatycznie, że w Grze z
płatnością online zwrot Wpłaty bez awansu jest pomniejszony o prowizję
operatora płatności, oraz możliwość wybrania zamiast tego „Powiadom
mnie” (decyzje [20](#d-20), [102](#d-102), [106](#d-106)).

**WO-16-9** Zakładając, że Gra ma płatność poza serwisem, gdy Gracz
zapisze się na Listę rezerwową, wtedy niczego nie płaci i nie widzi
danych do przelewu; płaci dopiero po awansie na Listę Gry (decyzja
[120](#d-120)).

### HU-19 Wypisz się z Listy Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę wypisać się z Listy Gry, aby zwolnić miejsce
dla innych Graczy.

**Scenariusz:** Gracz wypisuje się z Listy Gry. Jego Zapis przechodzi do
stanu „Wypisany”, a zwolnione miejsce zajmuje pierwszy Gracz z Listy
rezerwowej. W Grze z płatnością online Gracz dostaje zwrot Wpłaty, jeśli
wypisał się w Okresie zwrotu; w Grze z płatnością poza serwisem
potwierdzona Wpłata przechodzi w Okresie zwrotu do statusu „Do zwrotu”,
a pieniądze Organizator oddaje poza serwisem.

**Warunki odbioru:**

**WO-19-1** Zakładając, że Gracz jest na Liście Gry, a Lista rezerwowa
jest pusta, gdy Gracz wypisze się z Listy Gry, wtedy jego Zapis
przechodzi do stanu „Wypisany”, jego imię znika z Listy Gry, Organizator
widzi go wśród wypisanych Graczy, a liczba wolnych miejsc zwiększa się o
1.

**WO-19-2** Zakładając, że na Liście rezerwowej czeka co najmniej jedna
osoba, gdy Gracz wypisze się z Listy Gry, wtedy zwolnione miejsce
zajmuje pierwszy Gracz z Listy rezerwowej.

<span id="wo-19-3" class="anchor"></span>**WO-19-3** Zakładając, że Gra
ma płatność online, a Okres zwrotu jeszcze trwa, gdy Gracz wypisze się z
Listy Gry, wtedy jego Wpłata jest mu zwracana.

**WO-19-4** Zakładając, że Gra ma płatność online, a Okres zwrotu minął,
gdy Gracz wypisze się z Listy Gry, wtedy jego Wpłata nie jest zwracana.

<span id="wo-19-5" class="anchor"></span>**WO-19-5** Zakładając, że Gra
ma płatność poza serwisem, a Wpłata Gracza ma status „Potwierdzona”, gdy
Gracz wypisze się z Listy Gry w Okresie zwrotu, wtedy jego Wpłata
przechodzi do statusu „Do zwrotu”, a po Okresie zwrotu zostaje
„Potwierdzona”; Organizator widzi ją przy wypisanym Graczu (decyzje
[94](#d-94), [103](#d-103)).

Przy płatności poza serwisem system tylko oznacza Wpłatę jako „Do
zwrotu”; sam zwrot Organizator robi poza serwisem (decyzja [94](#d-94)).
Wpłata gotówką ma status „Do zapłaty” do końca Gry, więc przy wypisaniu
nie ma czego zwracać (decyzja [110](#d-110)).

### HU-20 Wypisz się z Listy rezerwowej

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę wypisać się z Listy rezerwowej, aby nie
ponosić zobowiązań związanych z udziałem w Grze.

**Scenariusz:** Gracz wypisuje się z Listy rezerwowej. Jego Zapis
przechodzi do stanu „Wypisany”, a jego imię znika z Listy rezerwowej.
Gracze, którzy byli za nim w kolejce, przesuwają się o jeden numer w
kolejce. Jeżeli Gracz zapłacił, jest ona zwracana niezależnie od tego,
ile czasu zostało do Gry.

**Warunki odbioru:**

**WO-20-1** Zakładając, że Gracz jest na Liście rezerwowej, gdy wypisze
się z Listy rezerwowej, wtedy jego Zapis przechodzi do stanu „Wypisany”,
a jego imię znika z Listy rezerwowej.

**WO-20-2** Zakładając, że za Graczem w kolejce na Liście rezerwowej
jest co najmniej 1 Gracz, gdy Gracz wypisze się z Listy rezerwowej,
wtedy Gracze za nim przesuwają się o jeden numer w kolejce.

**WO-20-3** Zakładając, że Gracz na Liście rezerwowej zapłacił w Grze z
płatnością online, gdy wypisze się z Listy rezerwowej, także godzinę
przed rozpoczęciem Gry, wtedy jego Wpłata jest mu zwracana.

Okres zwrotu nie dotyczy Listy rezerwowej. Uzasadnienie: Wpłata
rezerwowego to zamrożenie środków, żeby przy awansie nie trzeba było
płacić, a wypisanie z rezerwy nie zmienia sytuacji Organizatora.

### HU-21 Dowiedz się o awansie na Listę Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o awansie na Listę Gry, aby
wiedzieć, czy zaczęły mnie dotyczyć zobowiązania związane z udziałem w
Grze.

**Scenariusz:** Po awansie na Listę Gry Gracz otrzymuje wiadomość e-mail
z informacją o awansie, terminie Gry i o tym, czy Okres zwrotu jeszcze
trwa.

**Warunki odbioru:**

<span id="wo-21-1" class="anchor"></span>**WO-21-1** Zakładając, że
Gracz jest pierwszy w kolejce na Liście rezerwowej, gdy awansuje na
Listę Gry, wtedy w ciągu 3 minut otrzymuje wiadomość o awansie na adres
e-mail z Konta.

**WO-21-2** Gdy Gracz awansuje na Listę Gry z płatnością online po
Okresie zwrotu, wtedy wiadomość informuje go, że przy wypisaniu się z
Listy Gry nie dostanie zwrotu Wpłaty.

**WO-21-3** Gdy Gracz awansuje na Listę Gry z płatnością online w
trakcie Okresu zwrotu, wtedy wiadomość informuje go, kiedy Okres zwrotu
mija.

Mechanikę samego awansu (imię na Liście Gry, przesunięcie kolejki, stan
Zapisu) sprawdza [WO-16-6](#wo-16-6). Awans po Okresie zwrotu pozostaje
automatyczny (decyzja [19](#d-19), hipoteza do sprawdzenia w pilotażu).

### HU-22 Dowiedz się o usunięciu z Listy Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o usunięciu z Listy Gry, aby
nie przyjść na Grę, w której nie będę mógł wziąć udziału.

**Scenariusz:** Gdy Organizator usunie Gracza z Listy Gry
([HU-06](#hu-06-usuń-gracza-z-listy-gry)), Gracz otrzymuje wiadomość
e-mail o usunięciu, a jeśli Organizator podał powód, także o powodzie.
Wiadomość informuje też, że Gracz nie może ponownie zapisać się na tę
Grę, a w Grze z płatnością online także o zwrocie Wpłaty.

**Warunki odbioru:**

**WO-22-1** Gdy Organizator usunie Gracza z Listy Gry, wtedy w ciągu 3
minut Gracz otrzymuje wiadomość o usunięciu na adres e-mail z Konta.

**WO-22-2** Gdy Organizator usunie Gracza z Listy Gry z podaniem powodu,
wtedy wiadomość o usunięciu zawiera ten powód.

**WO-22-3** Gdy Organizator usunie Gracza z Listy Gry bez podania
powodu, wtedy wiadomość o usunięciu nie zawiera powodu.

**WO-22-4** Zakładając, że Gra ma płatność online, gdy Organizator
usunie Gracza z Listy Gry, wtedy wiadomość o usunięciu informuje Gracza
o zwrocie Wpłaty.

**WO-22-5** Gdy Organizator usunie Gracza z Listy Gry, wtedy wiadomość o
usunięciu informuje, że Gracz nie może ponownie zapisać się na tę Grę
(decyzja [87](#d-87)).

**WO-22-6** Zakładając, że usunięty Gracz ma Konto, gdy otworzy widok
swoich Gier, wtedy Gra jest oznaczona jako ta, z której został usunięty
([E-04](#e-04-informacje-o-grze-i-historia-gier)).

Mechanikę usunięcia (stan „Usunięty”, powód, zwrot Wpłaty, awans z Listy
rezerwowej, brak ponownego zapisu) opisuje
[HU-06](#hu-06-usuń-gracza-z-listy-gry) w
[E-01](#e-01-tworzenie-i-prowadzenie-gry).

### HU-23 Dowiedz się o odwołaniu Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o odwołaniu Gry, aby nie
przychodzić niepotrzebnie na obiekt.

**Scenariusz:** Gdy Organizator odwoła Grę, Gracze z Listy Gry i z Listy
rezerwowej otrzymują wiadomość e-mail o odwołaniu. W Grze z płatnością
online wiadomość informuje też o zwrocie Wpłaty.

**Warunki odbioru:**

**WO-23-1** Zakładając, że Gracz jest na Liście Gry lub na Liście
rezerwowej, gdy Organizator odwoła Grę, wtedy w ciągu 3 minut Gracz
otrzymuje wiadomość o odwołaniu na adres e-mail z Konta.

**WO-23-2** Zakładając, że Gracz zapłacił w Grze z płatnością online,
gdy Organizator odwoła Grę, wtedy wiadomość o odwołaniu informuje go o
zwrocie Wpłaty.

**WO-23-3** Zakładając, że Organizator podał powód odwołania, gdy odwoła
Grę, wtedy wiadomość o odwołaniu zawiera ten powód.

Zwrot Wpłat przy odwołaniu opisuje [HU-04](#hu-04-odwołaj-grę) „Odwołaj
Grę” ([E-01](#e-01-tworzenie-i-prowadzenie-gry)). Gra przechodzi do
stanu „Odwołana”, a Zapisy zostają w swoich stanach, bo zwrot musi być
do czegoś przypisany; o tym, komu zwrócić pieniądze, decyduje status
Wpłaty (decyzja [38](#d-38)). Stan „Wypisany” się nie nadaje, bo Gracz
nie zrezygnował.

### HU-24 Dowiedz się o zmianie Informacji dodatkowych Gry

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o zmianie Informacji
dodatkowych o Grze, aby bez dopytywania Organizatora wiedzieć, jak
dotrzeć na obiekt i jak na niego wejść.

**Scenariusz:** Gdy Organizator zmieni Informacje dodatkowe Gry
([HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze)), Gracze z Listy Gry
i z Listy rezerwowej otrzymują wiadomość e-mail z nowymi informacjami.

**Warunki odbioru:**

**WO-24-1** Zakładając, że Gracz jest na Liście Gry lub na Liście
rezerwowej, gdy Organizator zmieni Informacje dodatkowe Gry, wtedy w
ciągu 3 minut Gracz otrzymuje wiadomość o zmianie na adres e-mail z
Konta.

**WO-24-2** Gdy Gracz otrzyma wiadomość o zmianie, wtedy zawiera ona
nowe Informacje dodatkowe.

**WO-24-3** Zakładając, że Zapis Gracza jest w stanie „Wypisany” lub
„Usunięty”, gdy Organizator zmieni Informacje dodatkowe Gry, wtedy Gracz
nie otrzymuje wiadomości.

Źródło potrzeby: [G1](TeamUp-zalacznik-A.docx#g1) (pytanie o wejście na
obiekt), [G2](TeamUp-zalacznik-A.docx#g2) (pytanie o parking). Historia
powstała 23.11 dla spójności z
[HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry),
[HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry) i
[HU-04](#hu-04-odwołaj-grę): czynność Organizatora i informacja dla
Gracza to osobne historie.

### HU-25 Poproś o powiadomienie o wolnym miejscu

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana · **Rozszerza:** [HU-15](#hu-15-zapisz-się-na-listę-gry),
warunek {brak wolnych miejsc}

**Treść:** Jako Gracz chcę zostać powiadomiony, gdy zwolni się miejsce w
Grze, aby móc zapisać się na wolne miejsce bez zobowiązań Listy
rezerwowej.

**Scenariusz:** Gdy Gra nie ma wolnych miejsc, zalogowany Gracz może
włączyć Prośbę o powiadomienie. Gdy zwolni się miejsce, którego nie
zajmie nikt z Listy rezerwowej, Gracz dostaje wiadomość e-mail o wolnym
miejscu. Dostają ją wszyscy Gracze z Prośbą o powiadomienie, a miejsce
zajmuje ten, kto pierwszy się zapisze
([HU-15](#hu-15-zapisz-się-na-listę-gry)). Prośba działa do rozpoczęcia
lub odwołania Gry, do zapisu Gracza na Listę Gry albo Listę rezerwową
albo do jej wyłączenia przez Gracza.

**Warunki odbioru:**

**WO-25-1** Zakładając, że Gra ma wolne miejsca, gdy Gracz otworzy Grę,
wtedy nie widzi opcji Prośby o powiadomienie.

<span id="wo-25-2" class="anchor"></span>**WO-25-2** Zakładając, że Gra
nie ma wolnych miejsc, a Gracz nie jest zalogowany, gdy wybierze Prośbę
o powiadomienie, wtedy widzi, że aby dostawać powiadomienia, musi
zalogować się na Konto albo je założyć (decyzja [106](#d-106)).

**WO-25-3** Zakładając, że Gracz włączył Prośbę o powiadomienie, a Lista
rezerwowa jest pusta, gdy zwolni się miejsce na Liście Gry, wtedy w
ciągu 3 minut Gracz otrzymuje wiadomość e-mail o wolnym miejscu.

**WO-25-4** Zakładając, że 3 Graczy włączyło Prośbę o powiadomienie, a
Lista rezerwowa jest pusta, gdy zwolni się jedno miejsce, wtedy wszyscy
trzej otrzymują wiadomość w tym samym czasie, a miejsce zajmuje ten, kto
pierwszy się zapisze.

**WO-25-5** Zakładając, że Gracz z Prośbą o powiadomienie nie zdążył
zająć wolnego miejsca, gdy otworzy Grę, wtedy widzi, że Gra znów nie ma
wolnych miejsc, a jego Prośba nadal działa i przy kolejnym wolnym
miejscu dostanie następną wiadomość.

**WO-25-6** Zakładając, że Gracz włączył Prośbę o powiadomienie, a na
Liście rezerwowej jest co najmniej 1 Gracz, gdy zwolni się miejsce,
wtedy zajmuje je pierwszy Gracz z Listy rezerwowej
([HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)), a Gracz z Prośbą o
powiadomienie nie dostaje wiadomości (decyzja [105](#d-105)).

**WO-25-7** Zakładając, że Gracz włączył Prośbę o powiadomienie, gdy Gra
się rozpocznie albo zostanie odwołana, gdy Gracz zapisze się na Listę
Gry albo Listę rezerwową albo gdy sam wyłączy Prośbę, wtedy Prośba
przestaje działać (decyzje [106](#d-106), [107](#d-107), [124](#d-124)).

Zasady: decyzje [105](#d-105)–[107](#d-107) i [124](#d-124). Prośba o
powiadomienie nie jest Zapisem, nie wymaga Wpłaty i nie daje
pierwszeństwa.

### Diagram przypadków użycia E-03

<img src="diagramy/diagram_przypadkow_uzycia_E-03.drawio.svg"
style="width:5.83333in;height:4.25529in" />

Rysunek 3. Diagram przypadków użycia E-03 „Zapis na Grę”

Plik źródłowy: diagram_przypadkow_uzycia_E-03.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-03

| Aktor              | Rodzaj                    | Historie (asocjacje)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|--------------------|---------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Gracz              | Rola użytkownika          | [HU-15](#hu-15-zapisz-się-na-listę-gry), [HU-19](#hu-19-wypisz-się-z-listy-gry), [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej), [HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry), [HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry), [HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry), [HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry)                                                                                                                                                              |
| Operator płatności | Aktor zewnętrzny «system» | [HU-15](#hu-15-zapisz-się-na-listę-gry) (Wpłata przy zapisie), [HU-19](#hu-19-wypisz-się-z-listy-gry) (zwrot w Okresie zwrotu), [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej) (zwrot przy wypisaniu z rezerwy)                                                                                                                                                                                                                                                                                                      |
| Serwis e-mail      | Aktor zewnętrzny «system» | [HU-15](#hu-15-zapisz-się-na-listę-gry) (kod potwierdzający adres e-mail), [HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry) (informacja o awansie), [HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry) (informacja o usunięciu), [HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry) (informacja o odwołaniu Gry), [HU-24](#hu-24-dowiedz-się-o-zmianie-informacji-dodatkowych-gry) (informacja o zmianie Informacji dodatkowych), [HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu) (informacja o wolnym miejscu) |

[HU-16](#hu-16-zapisz-się-na-listę-rezerwową), HU-17, HU-18 i
[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu) nie mają
bezpośredniej asocjacji z Graczem, bo rozszerzają («extend») przypadki,
z którymi Gracz jest już połączony. Organizatora nie ma na tym
diagramie: usuwa Gracza w [HU-06](#hu-06-usuń-gracza-z-listy-gry)
([E-01](#e-01-tworzenie-i-prowadzenie-gry)), a w
[HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry) nie uczestniczy.

HU-17 i HU-18 (Gra na ustawienia) nie są opisane w tej dokumentacji:
należą do drugiej iteracji i wymagają opinii użytkowników (decyzja
[159](#d-159)).

## E-04 Informacje o Grze i historia Gier

Informacje widoczne przed zapisem (Organizator, liczba zapisanych, a
przy płatności online minimum) są warunkami
[HU-05](#hu-05-udostępnij-grę) (decyzje [125](#d-125), [126](#d-126),
[179](#d-179)).

| Kod                                               | Tytuł                              | Rola        | Priorytet |
|---------------------------------------------------|------------------------------------|-------------|-----------|
| [HU-26](#hu-26-zobacz-z-kim-grasz)                | Zobacz, z kim grasz                | Gracz       | wysoki    |
| [HU-27](#hu-27-przeglądaj-swoje-gry)              | Przeglądaj swoje Gry               | Gracz       | wysoki    |
| [HU-28](#hu-28-przeglądaj-gry-które-organizujesz) | Przeglądaj Gry, które organizujesz | Organizator | wysoki    |

### HU-26 Zobacz, z kim grasz

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę zobaczyć, z kim gram, aby wiedzieć, jakich
osób spodziewać się na boisku, i znać ich imiona.

**Scenariusz:** Gracz z Listy Gry po wejściu w Grę widzi imiona Graczy z
Listy Gry. Gracz z Listy rezerwowej widzi tylko imiona innych
rezerwowych, a imiona z Listy Gry dopiero po awansie. Przed zapisem, w
trakcie zapisu oraz po wypisaniu albo usunięciu imiona nie są widoczne.

**Warunki odbioru:**

**WO-26-1** Zakładając, że Gracz jest na Liście Gry, gdy wejdzie w Grę,
wtedy widzi imiona wszystkich Graczy z Listy Gry.

**WO-26-2** Zakładając, że Gracz jest na Liście rezerwowej, gdy wejdzie
w Grę, wtedy widzi imiona Graczy z Listy rezerwowej, a z Listy Gry tylko
liczbę zapisanych.

**WO-26-3** Zakładając, że Gracz awansował z Listy rezerwowej na Listę
Gry ([HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)), gdy wejdzie w
Grę, wtedy widzi imiona Graczy z Listy Gry.

**WO-26-4** Zakładając, że miejsce jest trzymane dla Gracza w trakcie
zapisu, gdy wejdzie w Grę, wtedy nie widzi imion, a inni widzą go jako
„1 osoba w trakcie zapisu”; imiona widzi dopiero po potwierdzeniu zapisu
(decyzja [14](#d-14)).

**WO-26-5** Zakładając, że Gracz wypisał się z Gry albo został z niej
usunięty, gdy wejdzie w Grę, wtedy nie widzi imion Graczy, tylko liczby
(decyzja [125](#d-125)).

Gracza niezapisanego na Grę opisuje [HU-05](#hu-05-udostępnij-grę)
(warunki o Organizatorze, liczbie zapisanych i ukrytych imionach). Imię
pochodzi z Konta (decyzja [3](#d-3)); profil Gracza nie wchodzi w zakres
tej dokumentacji.

### HU-27 Przeglądaj swoje Gry

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę przeglądać swoje Gry, aby sprawdzić
informacje o nadchodzących Grach oraz o tych, które już odbyłem.

**Scenariusz:** Gracz widzi listę swoich Gier podzieloną na nadchodzące
i minione. Przy nadchodzących widzi termin, Obiekt sportowy, to, czy
jest na Liście Gry, czy na Liście rezerwowej (z numerem w kolejce), i
status Wpłaty. Przy zakończonych widzi, gdzie i z kim grał oraz ile
ostatecznie zapłacił. Gry odwołane, Gry, z których się wypisał lub
został usunięty, oraz Gry, w których nie awansował z Listy rezerwowej,
są oznaczone i nie liczą się do Gier, w których wziął udział.

**Warunki odbioru:**

**WO-27-1** Zakładając, że Gracz jest zapisany na Grę, która jeszcze się
nie rozpoczęła, gdy otworzy swoje Gry, wtedy widzi ją wśród
nadchodzących z terminem, Obiektem sportowym i informacją, czy jest na
Liście Gry, czy na Liście rezerwowej (z numerem w kolejce).

**WO-27-2** Zakładając, że Gracz ma Wpłatę w nadchodzącej Grze, gdy
otworzy swoje Gry, wtedy przy tej Grze widzi status Wpłaty, a w Grze z
płatnością poza serwisem także sposób płatności
([HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną)).

**WO-27-3** Zakładając, że Gracz był na Liście Gry w Grze, która się
odbyła, gdy otworzy swoje Gry, wtedy widzi ją wśród minionych z
terminem, Obiektem sportowym, imionami Graczy z Listy Gry (decyzja
[125](#d-125)) i kwotą, jaką ostatecznie zapłacił, a przy płatności
online z uwzględnieniem zwrotu Nadwyżki
([HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki)).

**WO-27-4** Zakładając, że Gracz wziął udział w kilku Grach, gdy otworzy
swoje Gry, wtedy widzi, w ilu Grach wziął udział.

**WO-27-5** Zakładając, że Gra, na którą Gracz był zapisany, została
odwołana, gdy otworzy swoje Gry, wtedy widzi ją oznaczoną jako odwołaną,
z powodem, jeśli Organizator go podał, i statusem zwrotu Wpłaty
([HU-04](#hu-04-odwołaj-grę)).

**WO-27-6** Zakładając, że Gracz został usunięty z Gry, gdy otworzy
swoje Gry, wtedy widzi ją oznaczoną jako tę, z której został usunięty,
ze statusem zwrotu Wpłaty
([HU-22](#hu-22-dowiedz-się-o-usunięciu-z-listy-gry),
[HU-06](#hu-06-usuń-gracza-z-listy-gry)).

**WO-27-7** Zakładając, że Gracz wypisał się z Gry, gdy otworzy swoje
Gry, wtedy widzi ją oznaczoną jako tę, z której się wypisał, ze statusem
swojej Wpłaty.

**WO-27-8** Zakładając, że Gracz był na Liście rezerwowej i nie
awansował przed rozpoczęciem Gry, gdy otworzy swoje Gry, wtedy widzi ją
wśród minionych z informacją, że w niej nie grał, i statusem zwrotu
Wpłaty.

**WO-27-9** Zakładając, że Gra odwołana, Gra, z której Gracz się wypisał
lub został usunięty, albo Gra bez awansu z Listy rezerwowej jest już po
terminie, gdy Gracz otworzy swoje Gry, wtedy widzi ją wśród minionych z
oznaczeniem, a nie liczy się ona do Gier, w których wziął udział.

Kwota w Grze z płatnością poza serwisem to stała Cena (decyzja
[179](#d-179)), także przy gotówce, której Organizator nie potwierdza
(decyzja [118](#d-118)). Imiona w zakończonej Grze widzi tylko Gracz,
który był na jej Liście Gry; wypisany albo usunięty ich nie widzi
(decyzja [125](#d-125)). Gry, które Organizator prowadzi, opisuje
[HU-28](#hu-28-przeglądaj-gry-które-organizujesz); Gry, w których sam
grał, widzi tutaj.

### HU-28 Przeglądaj Gry, które organizujesz

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Organizator chcę przeglądać wszystko, co organizuję, aby
w jednym miejscu mieć nadchodzące Gry, historię wszystkich Gier i
ustawienia Serii.

**Scenariusz:** W Moich Grach Organizator ma sekcję Gier, które
organizuje, oddzieloną od Gier, w których bierze udział jako Gracz
([HU-27](#hu-27-przeglądaj-swoje-gry)). Sekcja ma dwa widoki. Widok Gier
pokazuje Gry nadchodzące, a pod nimi historię wszystkich Gier, także
tych z Serii, od najnowszej do najstarszej. Widok Serii Gier pokazuje
Serie; po wejściu w Serię Organizator widzi jej ustawienia i Gry z tej
Serii, może przejść do każdej z nich albo wyłączyć Serię
([HU-03](#hu-03-włącz-serię-gier)).

**Warunki odbioru:**

**WO-28-1** Zakładając, że Organizator prowadzi co najmniej jedną Grę,
gdy otworzy widok „Moje Gry”, wtedy widzi sekcję Gier, które organizuje,
oddzieloną od Gier, w których bierze udział jako Gracz.

**WO-28-2** Zakładając, że Organizator prowadzi Gry pojedyncze i Gry z
Serii, gdy otworzy widok Gier, wtedy widzi Gry nadchodzące, a pod nimi
historię wszystkich Gier, także tych z Serii, od najnowszej do
najstarszej.

**WO-28-3** Gdy Organizator otworzy widok Gier, wtedy przy każdej Grze
widzi termin, Obiekt sportowy, liczbę zapisanych w stosunku do limitu
miejsc i oznaczenie: zaplanowana, rozpoczęta, zakończona albo odwołana
(decyzja [155](#d-155)).

**WO-28-4** Zakładając, że Organizator jest w widoku Gier, gdy wejdzie w
Grę, wtedy widzi Graczy z Listy Gry i Listy rezerwowej (decyzja
[125](#d-125)), ich Wpłaty ([HU-08](#hu-08-zobacz-kto-zapłacił)) i
Wypłatę za tę Grę
([HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz)).

**WO-28-5** Zakładając, że Organizator ma co najmniej jedną Serię Gier,
gdy otworzy widok Serii, wtedy widzi swoje Serie z datą następnej Gry i
informacją, czy Seria jest aktywna (decyzja [46](#d-46)).

**WO-28-6** Zakładając, że Organizator jest w widoku Serii, gdy wejdzie
w Serię, wtedy widzi jej ustawienia (częstotliwość, wyprzedzenie, dzień
zakończenia, wiadomości o nowych Grach) i Gry z tej Serii, z których
może przejść do każdej Gry.

**WO-28-7** Zakładając, że Seria jest aktywna, gdy Organizator wyłączy
ją w widoku Serii, wtedy nie powstają kolejne Gry, a Gry już utworzone
zostają ([HU-03](#hu-03-włącz-serię-gier), decyzja [45](#d-45)).

**WO-28-8** Zakładając, że Organizator nie prowadzi żadnej Gry, gdy
otworzy widok „Moje Gry”, wtedy sekcja Gier, które organizuje, jest
pusta i pokazuje możliwość dodania nowej Gry
([HU-01](#hu-01-dodaj-nową-grę)).

<span id="wo-28-9" class="anchor"></span>**WO-28-9** Zakładając, że Gra
jest prywatna i jeszcze się nie rozpoczęła, gdy Organizator zmieni ją na
publiczną, wtedy Gra pojawia się w Katalogu Gier
([HU-29](#hu-29-znajdź-grę)); zmiana z publicznej na prywatną nie jest
możliwa (decyzja [140](#d-140)).

[HU-28](\l) obejmuje Gry i Serie Gier, bo widok Serii jest częścią
jednego przeglądu tego, co Organizator prowadzi (decyzje [127](#d-127),
[163](#d-163)); osobna historia rozdzieliłaby jeden cel Organizatora.
Zmiany w Grze z poziomu tego widoku opisują inne historie: Informacje
dodatkowe ([HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze), także „ta
i kolejne” w Serii), odwołanie ([HU-04](#hu-04-odwołaj-grę)), usunięcie
Gracza ([HU-06](#hu-06-usuń-gracza-z-listy-gry)). Ustawień Serii nie
można zmienić; Organizator wyłącza Serię i włącza nową (decyzja
[128](#d-128)).

### Diagram przypadków użycia E-04

<img src="diagramy/diagram_przypadkow_uzycia_E-04.drawio.svg"
style="width:5.83333in;height:4.32271in" />

Rysunek 4. Diagram przypadków użycia E-04 „Informacje o Grze i historia
Gier”

Plik źródłowy: diagram_przypadkow_uzycia_E-04.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-04

| Aktor       | Rodzaj           | Historie (asocjacje)                                                     |
|-------------|------------------|--------------------------------------------------------------------------|
| Gracz       | Rola użytkownika | [HU-26](#hu-26-zobacz-z-kim-grasz), [HU-27](#hu-27-przeglądaj-swoje-gry) |
| Organizator | Rola użytkownika | [HU-28](#hu-28-przeglądaj-gry-które-organizujesz)                        |

[E-04](#e-04-informacje-o-grze-i-historia-gier) nie ma aktorów
zewnętrznych: wszystkie trzy historie pokazują dane zapisane w
aplikacji, bez wiadomości e-mail i bez płatności. Gracz niezapisany na
Grę nie jest osobnym aktorem; to, co widzi przed zapisem, opisuje
[HU-05](#hu-05-udostępnij-grę) w
[E-01](#e-01-tworzenie-i-prowadzenie-gry) (decyzja [1](#d-1): jeden
aktor Gracz). [E-04](#e-04-informacje-o-grze-i-historia-gier) nie ma
relacji «extend» ani «include»: działania dostępne z widoku „Moje Gry”
(wyłączenie Serii – [HU-03](#hu-03-włącz-serię-gier), zmiana Informacji
dodatkowych – [HU-02](#hu-02-edytuj-informacje-dodatkowe-o-grze),
odwołanie – [HU-04](#hu-04-odwołaj-grę), usunięcie Gracza –
[HU-06](#hu-06-usuń-gracza-z-listy-gry)) są osobnymi przypadkami na
diagramie [E-01](#e-01-tworzenie-i-prowadzenie-gry). Wyjątkiem jest
zmiana Gry z prywatnej na publiczną ([WO-28-9](#wo-28-9)), która nie ma
własnej historii i zostaje częścią
[HU-28](#hu-28-przeglądaj-gry-które-organizujesz).

## E-05 Znajdowanie Gier

Epika obejmuje także pełne Gry, bo można się na nie zapisać na Listę
rezerwową albo poprosić o powiadomienie (decyzja [157](#d-157)).
[E-05](#e-05-znajdowanie-gier) nie zastępuje grup na Facebooku, tylko
pomaga tym, którzy szukają Gry poza nimi (wniosek z 16.11). Na listę
trafiają tylko Gry publiczne (decyzje [136](#d-136)–[140](#d-140)).

| Kod                        | Tytuł      | Rola  | Priorytet |
|----------------------------|------------|-------|-----------|
| [HU-29](#hu-29-znajdź-grę) | Znajdź Grę | Gracz | średni    |

### HU-29 Znajdź Grę

**Priorytet:** średni · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę znaleźć Grę, do której mogę dołączyć, aby
zagrać także wtedy, gdy nie mam linku od Organizatora.

**Scenariusz:** Gracz przegląda listę albo mapę nadchodzących Gier
publicznych i zawęża je filtrami. Po wybraniu Gry przechodzi na jej
stronę, gdzie może się zapisać
([HU-15](#hu-15-zapisz-się-na-listę-gry)), zapisać na Listę rezerwową
([HU-16](#hu-16-zapisz-się-na-listę-rezerwową)) albo poprosić o
powiadomienie o wolnym miejscu
([HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)).

**Warunki odbioru:**

**WO-29-1** Zakładając, że istnieją nadchodzące Gry publiczne, gdy Gracz
otworzy Katalog Gier, wtedy widzi je od najbliższego terminu, z
terminem, Obiektem sportowym, poziomem, rodzajem składu, Ceną i liczbą
wolnych miejsc.

**WO-29-2** Zakładając, że Gra jest prywatna, gdy Gracz przegląda listę
albo mapę Gier, wtedy jej nie widzi (decyzja [136](#d-136)).

**WO-29-3** Zakładając, że Gra się rozpoczęła albo została odwołana, gdy
Gracz przegląda listę albo mapę Gier, wtedy jej nie widzi (decyzja
[138](#d-138)).

**WO-29-4** Zakładając, że Gra publiczna nie ma wolnych miejsc, gdy
Gracz przegląda Katalog Gier, wtedy widzi ją oznaczoną jako pełną
(decyzja [138](#d-138)).

**WO-29-5** Gdy Gracz ustawi filtry (termin, miasto, Obiekt sportowy,
poziom, Rodzaj składu, Cena, tylko z wolnymi miejscami), wtedy widzi
tylko Gry spełniające wszystkie wybrane filtry (decyzja [137](#d-137)).

**WO-29-6** Zakładając, że Gracz przełączy widok na mapę, gdy mapa się
otworzy, wtedy widzi te same Gry co na liście, z tymi samymi filtrami,
jako punkty w miejscu Obiektów sportowych, a kilka Gier na jednym
Obiekcie sportowym pod jednym punktem.

**WO-29-7** Gdy Gracz wybierze Grę z listy albo z mapy, wtedy przechodzi
na stronę Gry i widzi to samo co osoba z linkiem
([HU-05](#hu-05-udostępnij-grę)).

**WO-29-8** Zakładając, że Gracz nie ma Konta, gdy otworzy Katalog Gier
(listę albo mapę), wtedy widzi je bez logowania, tak samo jak zalogowany
Gracz.

**WO-29-9** Zakładając, że Organizator zmienił Grę z prywatnej na
publiczną, gdy Gracz otworzy Katalog Gier, wtedy ta Gra jest w Katalogu
(decyzja [140](#d-140)).

Lista, mapa i filtry to jedna historia, bo służą jednemu celowi Gracza i
pokazują te same Gry (decyzja [138](#d-138)). Potrzebę potwierdzają
badania: gracze wielokrotnie przeglądają grupę, zanim znajdą wolne
miejsce ([W15](TeamUp-zalacznik-A.docx#w15)). Miasto wynika z adresu
Obiektu sportowego podanego przy tworzeniu Gry
([HU-01](#hu-01-dodaj-nową-grę)).

### Diagram przypadków użycia E-05

<img src="diagramy/diagram_przypadkow_uzycia_E-05.drawio.svg"
style="width:5.83333in;height:2.75716in" />

Rysunek 5. Diagram przypadków użycia E-05 „Znajdowanie Gier”

Plik źródłowy: diagram_przypadkow_uzycia_E-05.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-05

| Aktor | Rodzaj           | Historie (asocjacje)       |
|-------|------------------|----------------------------|
| Gracz | Rola użytkownika | [HU-29](#hu-29-znajdź-grę) |

## E-06 Granie z wiarygodnymi ludźmi

Historie opierają się na decyzjach [50](#d-50)–[78](#d-78), [97](#d-97)
i [129](#d-129)–[135](#d-135). Zgłoszenie wysyła każdy z Kontem (rola
Gracz), rozpatruje je Administrator (decyzja [55](#d-55)).

| Kod                                                     | Tytuł                                    | Rola                   | Priorytet |
|---------------------------------------------------------|------------------------------------------|------------------------|-----------|
| [HU-30](#hu-30-zgłoś-grę-albo-konto)                    | Zgłoś Grę albo Konto                     | Gracz                  | wysoki    |
| [HU-31](#hu-31-dowiedz-się-o-wyniku-zgłoszenia)         | Dowiedz się o wyniku Zgłoszenia          | Gracz                  | wysoki    |
| [HU-32](#hu-32-rozpatrz-zgłoszenie)                     | Rozpatrz Zgłoszenie                      | Administrator          | wysoki    |
| [HU-33](#hu-33-rozstrzygnij-sprawę)                     | Rozstrzygnij Sprawę                      | Administrator          | wysoki    |
| [HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy) | Dowiedz się o Sprawie, która Cię dotyczy | Gracz albo Organizator | wysoki    |

### HU-30 Zgłoś Grę albo Konto

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę zgłosić Grę albo Konto, aby Administrator
zareagował na nadużycie, którego sam nie mogę rozwiązać.

**Scenariusz:** Gracz z Kontem zgłasza Grę albo Konto innego
użytkownika, wybierając powód. Zgłoszenie trafia do Administratora w
stanie „Wysłane”. Do czasu rozpatrzenia Gracz może je wycofać.

**Warunki odbioru:**

**WO-30-1** Zakładając, że Gracz ma Konto, gdy zgłosi Grę albo Konto i
wybierze powód (np. obraźliwe treści, podszywanie się, nieprawdziwa Gra,
Gra się nie odbyła, zawyżona Cena, inny z opisem), wtedy Zgłoszenie ma
stan „Wysłane” i widzi je Administrator (decyzje [56](#d-56),
[59](#d-59), [133](#d-133)).

<span id="wo-30-2" class="anchor"></span>**WO-30-2** Zakładając, że
Gracz nie ma Konta, gdy chce zgłosić Grę, wtedy widzi, że musi założyć
Konto, aby dostać informację o wyniku (decyzja [132](#d-132)).

<span id="wo-30-3" class="anchor"></span>**WO-30-3** Zakładając, że
Gracz nie jest zapisany na Grę, gdy ją zgłosi, wtedy Zgłoszenie zostaje
przyjęte tak samo jak od zapisanego Gracza (decyzja [132](#d-132)).

**WO-30-4** Zakładając, że Zgłoszenie ma stan „Wysłane”, gdy Gracz je
wycofa, wtedy Zgłoszenie zostaje usunięte (decyzja [73](#d-73)).

**WO-30-5** Zakładając, że Administrator rozpatrzył już Zgłoszenie, gdy
Gracz chce je wycofać, wtedy nie jest to możliwe.

**WO-30-6** Zakładając, że od rozpoczęcia Gry minęło mniej niż 24
godziny, gdy Gracz zgłosi, że Gra się nie odbyła, wtedy Zgłoszenie
zostaje przyjęte, a Wypłata czeka na jego rozpatrzenie najdłużej 48
godzin od rozpoczęcia Gry (decyzje [72](#d-72), [74](#d-74),
[112](#d-112)).

**WO-30-7** Zakładając, że od rozpoczęcia Gry minęło ponad 24 godziny,
gdy Gracz chce zgłosić, że Gra się nie odbyła, wtedy nie może tego
zrobić w aplikacji i widzi adres e-mail do kontaktu z Administratorem
(decyzja [75](#d-75)).

**WO-30-8** Zakładając, że dla Gry jest otwarta Sprawa, gdy Gracz zgłosi
tę Grę, wtedy Zgłoszenie od razu ma stan „Włączone do Sprawy”; gdy
Sprawa jest zamknięta, Zgłoszenie jest odrzucane (decyzja [74](#d-74)).

### HU-31 Dowiedz się o wyniku Zgłoszenia

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz chcę dowiedzieć się o wyniku mojego Zgłoszenia,
aby wiedzieć, czy Administrator zareagował, a gdy chodzi o pieniądze –
czy dostanę zwrot.

**Scenariusz:** Gdy Administrator odrzuci Zgłoszenie albo rozstrzygnie
Sprawę, do której je włączono, Gracz otrzymuje wiadomość e-mail z
wynikiem.

**Warunki odbioru:**

**WO-31-1** Zakładając, że Gracz wysłał Zgłoszenie, gdy Administrator je
odrzuci, wtedy w ciągu 3 minut Gracz otrzymuje wiadomość e-mail z
wyjaśnieniem (stałym albo podanym przez Administratora) i adresem do
kontaktu (decyzja [73](#d-73)).

**WO-31-2** Zakładając, że Zgłoszenie Gracza zostało włączone do Sprawy,
gdy Administrator rozstrzygnie Sprawę, wtedy w ciągu 3 minut Gracz
otrzymuje wiadomość e-mail z wynikiem i uzasadnieniem (decyzja
[65](#d-65)).

**WO-31-3** Zakładając, że Sprawa dotyczyła Gry z płatnością online, a
jej rozstrzygnięciem jest zwrot Graczom, gdy Gracz otrzyma wiadomość o
wyniku, wtedy wiadomość informuje go o zwrocie Wpłaty (decyzja
[77](#d-77)).

**WO-31-4** Zakładając, że kilku Graczy zgłosiło tę samą Grę, gdy
Administrator rozstrzygnie Sprawę, wtedy każdy z nich otrzymuje
wiadomość o wyniku.

### HU-32 Rozpatrz Zgłoszenie

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Administrator chcę rozpatrywać Zgłoszenia, aby oddzielić
bezpodstawne Zgłoszenia od prawdziwych nadużyć i zatrzymać pieniądze,
zanim trafią do nieuczciwego Organizatora.

**Scenariusz:** Administrator w panelu administratora widzi Zgłoszenia w
stanie „Wysłane” z powodem i tym, czego dotyczą. Odrzuca bezpodstawne
albo otwiera Sprawę. Może też otworzyć Sprawę bez Zgłoszeń, gdy sam
zauważy nadużycie.

**Warunki odbioru:**

**WO-32-1** Zakładając, że są Zgłoszenia w stanie „Wysłane”, gdy
Administrator otworzy panel administratora, wtedy widzi je z powodem,
zgłaszającym i tym, czego dotyczą, a kilka Zgłoszeń tej samej Gry albo
tego samego Konta widzi razem (decyzja [56](#d-56)).

**WO-32-2** Zakładając, że Zgłoszenie dotyczy Gry, gdy Administrator je
otworzy, wtedy widzi Grę, jej Zapisy i Wpłaty, także gdy Gra została
odwołana albo się odbyła (decyzja [52](#d-52)).

**WO-32-3** Zakładając, że Zgłoszenie jest bezpodstawne, gdy
Administrator je odrzuci, wtedy Zgłoszenie ma stan „Odrzucone”, a
zgłaszający dostaje informację
([HU-31](#hu-31-dowiedz-się-o-wyniku-zgłoszenia)).

**WO-32-4** Zakładając, że Zgłoszenie jest zasadne, gdy Administrator
otworzy Sprawę, wtedy Sprawa ma stan „Otwarta”, Zgłoszenia tej Gry albo
Konta mają stan „Włączone do Sprawy”, a osoba, której Sprawa dotyczy,
dostaje informację
([HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy)).

<span id="wo-32-5" class="anchor"></span>**WO-32-5** Zakładając, że
Sprawa dotyczy Gry z Wypłatą w stanie „Czeka na realizację”, gdy
Administrator otworzy Sprawę, wtedy Wypłata przechodzi do stanu
„Zawieszona” (decyzja [70](#d-70)).

**WO-32-6** Zakładając, że Administrator sam zauważył nadużycie, gdy
otworzy Sprawę bez Zgłoszeń, wtedy Sprawa powstaje tak samo jak ze
Zgłoszenia (decyzja [62](#d-62)).

**WO-32-7** Zakładając, że dla Gry jest już Sprawa, gdy Administrator
chce otworzyć kolejną, wtedy nie jest to możliwe; nowe Zgłoszenia
trafiają do istniejącej Sprawy (decyzja [61](#d-61)).

### HU-33 Rozstrzygnij Sprawę

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Administrator chcę rozstrzygnąć Sprawę, aby zastosować
proporcjonalne środki wobec nadużycia i rozstrzygnąć, co dzieje się z
pieniędzmi.

**Scenariusz:** Administrator analizuje Sprawę, w razie potrzeby prosi o
wyjaśnienia (np. dowód rezerwacji obiektu), a potem ją zamyka: podaje
wynik, uzasadnienie, w Sprawie o Grę także rozstrzygnięcie Wypłaty, i
stosuje dobrane środki. Po odwołaniu przesłanym e-mailem może ponownie
otworzyć Sprawę.

**Warunki odbioru:**

**WO-33-1** Zakładając, że Sprawa jest otwarta, gdy Administrator ją
zamknie, wtedy musi podać wynik i uzasadnienie, a Sprawa ma stan
„Zamknięta” (decyzja [76](#d-76)).

<span id="wo-33-2" class="anchor"></span>**WO-33-2** Zakładając, że
Sprawa dotyczy Gry z Wypłatą „Zawieszona”, gdy Administrator wybierze
rozstrzygnięcie „wypłata Organizatorowi”, wtedy Wypłata przechodzi do
stanu „W trakcie realizacji” (decyzja [77](#d-77)).

<span id="wo-33-3" class="anchor"></span>**WO-33-3** Zakładając, że
Sprawa dotyczy Gry z Wypłatą „Zawieszona”, gdy Administrator wybierze
rozstrzygnięcie „zwrot Graczom”, wtedy Wypłata przechodzi do stanu
„Anulowana”, a Wpłaty Graczy do statusu „Do zwrotu” (decyzje
[57](#d-57), [77](#d-77)).

**WO-33-4** Zakładając, że Wypłata za Grę jest już „Zrealizowana”, gdy
Administrator zamyka Sprawę, wtedy rozstrzygnięcie Wypłaty to „nie
dotyczy”, a środki dotyczą tylko Konta (decyzja [71](#d-71)).

**WO-33-5** Gdy Administrator zamyka Sprawę, wtedy może zastosować jeden
lub więcej środków: ostrzeżenie, usunięcie albo zmianę treści, odwołanie
Gry ze zwrotami, wyłączenie Serii, blokadę tworzenia Gier, czasową albo
trwałą blokadę Konta (decyzja [129](#d-129)).

**WO-33-6** Zakładając, że Administrator blokuje tworzenie Gier albo
Konto Organizatora, gdy zamyka Sprawę, wtedy sam wybiera, które z
istniejących Gier tego Organizatora odwołać ze zwrotami (decyzja
[130](#d-130)).

**WO-33-7** Zakładając, że Administrator blokuje Konto Gracza, gdy
zamyka Sprawę, wtedy sam wybiera, z których Gier go usunąć, a Wpłata
usuniętego Gracza zostaje u Organizatora, chyba że jego miejsce zajmie
ktoś inny (decyzje [131](#d-131), [134](#d-134)).

**WO-33-8** Zakładając, że Sprawa jest zamknięta, a osoba, której
dotyczy, odwołała się e-mailem, gdy Administrator ponownie otworzy
Sprawę, wtedy Sprawa ma stan „Otwarta”; po rozstrzygnięciu kwestii
pieniędzy dotyczy to już tylko środków wobec Kont (decyzje [76](#d-76),
[135](#d-135)).

### HU-34 Dowiedz się o Sprawie, która Cię dotyczy

**Priorytet:** wysoki · **Autor:** Rayan Sulik · **Status:**
zaakceptowana

**Treść:** Jako Gracz albo Organizator, którego dotyczy Sprawa, chcę
dowiedzieć się o jej otwarciu i wyniku, aby od początku wiedzieć, że
Administrator sprawdza moją Grę albo Konto, a po rozstrzygnięciu znać
jego decyzję z uzasadnieniem i móc się od niej odwołać.

**Scenariusz:** Gdy Administrator otworzy Sprawę dotyczącą Gry albo
Konta, osoba, której dotyczy, dostaje wiadomość e-mail. Po zamknięciu
Sprawy dostaje wynik z uzasadnieniem i informację, że może się odwołać
e-mailem.

**Warunki odbioru:**

**WO-34-1** Zakładając, że Administrator otworzył Sprawę dotyczącą Gry,
gdy Sprawa powstanie, wtedy w ciągu 3 minut Organizator tej Gry
otrzymuje wiadomość e-mail o otwarciu Sprawy, a w Grze widzi, że Wypłata
jest zawieszona (decyzja [78](#d-78),
[HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz)).

**WO-34-2** Zakładając, że Administrator otworzył Sprawę dotyczącą
Konta, gdy Sprawa powstanie, wtedy w ciągu 3 minut właściciel Konta
otrzymuje wiadomość e-mail o otwarciu Sprawy (decyzja [78](#d-78)).

**WO-34-3** Zakładając, że Sprawa została zamknięta, gdy osoba, której
dotyczy, otrzyma wiadomość o wyniku, wtedy wiadomość zawiera wynik,
uzasadnienie, zastosowane środki i adres e-mail, na który może się
odwołać (decyzje [78](#d-78), [135](#d-135)).

**WO-34-4** Zakładając, że Administrator zablokował tworzenie Gier albo
Konto, gdy zablokowana osoba spróbuje utworzyć Grę albo zapisać się na
Grę, wtedy nie jest to możliwe, a ona widzi informację o blokadzie
(decyzja [129](#d-129)).

Dowód i wyjaśnienia, o które prosi Administrator, osoba przesyła
e-mailem; aplikacja nie ma do tego osobnego interfejsu (decyzja
[135](#d-135)).

### Diagram przypadków użycia E-06

<img src="diagramy/diagram_przypadkow_uzycia_E-06.drawio.svg"
style="width:5.83333in;height:4.72141in" />

Rysunek 6. Diagram przypadków użycia E-06 „Granie z wiarygodnymi ludźmi”

Plik źródłowy: diagram_przypadkow_uzycia_E-06.drawio.svg (draw.io).

Tabela poniżej wymienia asocjacje aktorów pokazane na diagramie.

#### Aktorzy diagramu przypadków użycia E-06

| Aktor              | Rodzaj                    | Historie (asocjacje)                                                                                                                                  |
|--------------------|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| Gracz              | Rola użytkownika          | [HU-30](#hu-30-zgłoś-grę-albo-konto), [HU-31](#hu-31-dowiedz-się-o-wyniku-zgłoszenia), [HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy)        |
| Organizator        | Rola użytkownika          | [HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy)                                                                                               |
| Administrator      | Rola użytkownika          | [HU-32](#hu-32-rozpatrz-zgłoszenie), [HU-33](#hu-33-rozstrzygnij-sprawę)                                                                              |
| Serwis e-mail      | Aktor zewnętrzny «system» | [HU-31](#hu-31-dowiedz-się-o-wyniku-zgłoszenia) (wynik Zgłoszenia), [HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy) (otwarcie i wynik Sprawy) |
| Operator płatności | Aktor zewnętrzny «system» | [HU-33](#hu-33-rozstrzygnij-sprawę) (zwrot Graczom albo przelew Wypłaty)                                                                              |

# 4. Diagramy aktywności

Diagramy aktywności pokazują przebieg sześciu głównych procesów systemu
(decyzje [150](#d-150), [162](#d-162)). Tory są oznaczone kodami z
architektury (tabela [ARCH-1](#tabela-arch-1.-elementy-architektury)).
Elementy diagramów mają kody: A – akcja, D – decyzja, T – zdarzenie
czasowe; opisy przebiegu odwołują się do nich w nawiasach. Diagramy
pokazują główny przepływ, a przypadki szczegółowe opisują warunki
odbioru historii.

Procesy wybrano według trzech kryteriów: leżą na głównej drodze wartości
aplikacji, mają najwięcej rozgałęzień, oczekiwania na upływ czasu albo
kilku uczestników naraz, a ich przebieg trudno odczytać z samych
historii. Razem obejmują życie Gry od utworzenia, przez zapis i
wypisanie, do rozliczenia albo odwołania.

| Kod                                                 | Proces                              | Historie                                                                                                                                                                                                                                | Tory                                      |
|-----------------------------------------------------|-------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------|
| [AD-01](#ad-01-utworzenie-i-udostępnienie-gry)      | Utworzenie i udostępnienie Gry      | [HU-01](#hu-01-dodaj-nową-grę), [HU-03](#hu-03-włącz-serię-gier), [HU-05](#hu-05-udostępnij-grę)                                                                                                                                        | U2, K2                                    |
| [AD-02](#ad-02-zapis-na-grę)                        | Zapis na Grę                        | [HU-15](#hu-15-zapisz-się-na-listę-gry), [HU-16](#hu-16-zapisz-się-na-listę-rezerwową), [HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)                                                                                         | U1, K2, Z1                                |
| [AD-03](#ad-03-wypisanie-z-listy-gry)               | Wypisanie z Listy Gry               | [HU-19](#hu-19-wypisz-się-z-listy-gry), [HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry), [HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu), [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą)                         | U1, K2, U2, U1 (Gracz z Listy rezerwowej) |
| [AD-04](#ad-04-rozliczenie-wpłaty-poza-serwisem)    | Rozliczenie Wpłaty poza serwisem    | [HU-11](#hu-11-potwierdź-wpłatę), [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną)                                                                                                                                                            | U1, K2, U2                                |
| [AD-05](#ad-05-rozliczenie-gry-z-płatnością-online) | Rozliczenie Gry z płatnością online | [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz), [HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki), [HU-16](#hu-16-zapisz-się-na-listę-rezerwową), [HU-32](#hu-32-rozpatrz-zgłoszenie), [HU-33](#hu-33-rozstrzygnij-sprawę) | K2, U3, Z1                                |
| [AD-06](#ad-06-odwołanie-gry)                       | Odwołanie Gry                       | [HU-04](#hu-04-odwołaj-grę), [HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry)                                                                                                                                                                | U2, K2, Z1, U1                            |

## AD-01 Utworzenie i udostępnienie Gry

**Historie:** [HU-01](#hu-01-dodaj-nową-grę),
[HU-03](#hu-03-włącz-serię-gier), [HU-05](#hu-05-udostępnij-grę).

**Cel i wynik:** proces zaczyna Organizator, który chce zebrać skład na
Grę. Kończy się utworzoną Grą w stanie „Zaplanowana” z linkiem
opublikowanym na grupie albo w Messengerze, a przy niezweryfikowanym
Rachunku do Wypłat bez Gry, do zakończenia weryfikacji.

**Przebieg:** Organizator wybiera dodanie Gry (A1); jeśli nie jest
zalogowany (D1), loguje się albo zakłada Konto (A2,
[WO-01-8](#wo-01-8)). Podaje dane Gry (A3), a gdy brakuje danych
obowiązkowych (D2), K2 je wskazuje (A4) i Organizator wraca do
formularza ([WO-01-2](#wo-01-2)). Przy płatności poza serwisem (D3)
Organizator podaje dane do przelewu i decyduje o gotówce (A5,
[WO-01-10](#wo-01-10)). Przy płatności online bez zweryfikowanego
Rachunku do Wypłat (D5) Organizator wybiera (D4): podłącza konto i czeka
na weryfikację (A6, [WO-01-9](#wo-01-9),
[HU-10](#hu-10-podłącz-rachunek-do-wypłat)) albo przechodzi na płatność
poza serwisem. K2 wylicza Cenę (A7, decyzje [30](#d-30), [179](#d-179)) i
tworzy Grę w stanie „Zaplanowana” z własną stroną i linkiem (A8).
Organizator może od razu włączyć Serię Gier (D6, A9, A10;
[HU-03](#hu-03-włącz-serię-gier)).
Na końcu K2 przygotowuje link i treść posta (A11), a Organizator
publikuje je na grupie albo w Messengerze (A12,
[HU-05](#hu-05-udostępnij-grę)).

**Uproszczenia:** wybór widoczności, pola opcjonalne i zaznaczenie, że
Organizator gra, są częścią akcji A3 ([WO-01-6](#wo-01-6),
[WO-01-11](#wo-01-11)); Serię Gier można włączyć także później, czego
diagram nie pokazuje.

<img src="diagramy/AD-01_utworzenie_gry.drawio.svg"
style="width:4.56693in;height:8.83674in" />

Rysunek 7. AD-01 – diagram aktywności „Utworzenie i udostępnienie Gry”

Plik źródłowy: AD-01_utworzenie_gry.drawio.svg (draw.io).

## AD-02 Zapis na Grę

**Historie:** [HU-15](#hu-15-zapisz-się-na-listę-gry),
[HU-16](#hu-16-zapisz-się-na-listę-rezerwową),
[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu).

**Cel i wynik:** proces zaczyna Gracz, który otworzył link do Gry.
Kończy się Zapisem na Listę Gry albo Listę rezerwową, Prośbą o
powiadomienie albo – gdy warunki zapisu nie zostaną spełnione w 2 minuty
– usunięciem Zapisu i zwolnieniem miejsca.

**Przebieg:** Gracz otwiera link (A1), a K2 pokazuje stronę Gry (A2).
Zapis jest możliwy tylko w Grze „Zaplanowanej” (D1, A3;
[WO-04-6](#wo-04-6)). Gdy Gra nie ma wolnych miejsc (D2), Gracz wybiera
(D3) Listę rezerwową po zapoznaniu się z jej zasadami (A6,
[WO-16-8](#wo-16-8)) albo Prośbę o powiadomienie, którą K2 zapisuje
tylko zalogowanemu Graczowi (D4, A4, A7; [WO-25-2](#wo-25-2)). Gracz
podaje sposób płatności, a gdy nie jest zalogowany – także imię i e-mail
(A8). Zalogowany Gracz w Grze bez płatności online zapisuje się od razu
(D5, [WO-15-1](#wo-15-1)). W pozostałych przypadkach K2 trzyma miejsce
przez 2 minuty (A9; decyzje [14](#d-14), [16](#d-16)): niezalogowany
Gracz wpisuje kod z wiadomości e-mail (D6, A10), a przy płatności online
płaci przez Z1 (D7, A11). Te kroki leżą w obszarze przerywalnym: jeśli
przed ich zakończeniem minie 2 minuty od zapisu (T1), K2 usuwa Zapis i
zwalnia miejsce (A12, [WO-15-5](#wo-15-5)). Po spełnieniu warunków K2
zapisuje Gracza na Listę Gry albo Listę rezerwową (A13).

**Uproszczenia:** blokada ponownego zapisu usuniętego Gracza
([WO-06-7](#wo-06-7)) nie jest pokazana.

<img src="diagramy/AD-02_zapis_na_gre.drawio.svg"
style="width:5.83333in;height:7.84661in" />

Rysunek 8. AD-02 – diagram aktywności „Zapis na Grę”

Plik źródłowy: AD-02_zapis_na_gre.drawio.svg (draw.io).

## AD-03 Wypisanie z Listy Gry

**Historie:** [HU-19](#hu-19-wypisz-się-z-listy-gry),
[HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry),
[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu),
[HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą).

**Cel i wynik:** proces zaczyna Gracz, który nie może przyjść na Grę.
Kończy się Zapisem w stanie „Wypisany”, zajętym albo zwolnionym miejscem
i rozliczoną Wpłatą.

**Przebieg:** Gracz wybiera wypisanie (A1), K2 pokazuje skutki
wypisania, czyli czy Wpłata wróci w Okresie zwrotu (A2), a po
potwierdzeniu (D1) zmienia stan Zapisu na „Wypisany” (A3). Jeśli na
Liście rezerwowej ktoś czeka (D2), pierwszy Gracz awansuje od razu, w
tym samym żądaniu (A4, [WO-16-6](#wo-16-6)); K2 wysyła mu wiadomość
e-mail (A5), którą Gracz otrzymuje (A7,
[HU-21](#hu-21-dowiedz-się-o-awansie-na-listę-gry)). Jeśli Lista
rezerwowa jest pusta, K2 powiadamia Graczy z Prośbą o powiadomienie (A6,
[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)), a w ostatnich
24 godzinach przed Grą także Organizatora (D3, A8, A9;
[WO-07-6](#wo-07-6)). Na końcu K2 rozlicza Wpłatę (D4): przy płatności
online zwraca ją w Okresie zwrotu albo gdy miejsce zajął rezerwowy (D5,
A10; [WO-19-3](#wo-19-3), decyzja [36](#d-36)); przy płatności poza
serwisem ustawia „Do zwrotu” tylko Wpłatę „Potwierdzoną” w Okresie
zwrotu (D6, A11; [WO-19-5](#wo-19-5)).

**Uproszczenia:** warunki „mniej niż 24 h do Gry” i „Gra utworzona co
najmniej 3 dni wcześniej” są w jednej decyzji D3.

<img src="diagramy/AD-03_wypisanie_z_listy_gry.drawio.svg"
style="width:5.83333in;height:7.21096in" />

Rysunek 9. AD-03 – diagram aktywności „Wypisanie z Listy Gry”

Plik źródłowy: AD-03_wypisanie_z_listy_gry.drawio.svg (draw.io).

## AD-04 Rozliczenie Wpłaty poza serwisem

**Historie:** [HU-11](#hu-11-potwierdź-wpłatę),
[HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną).

**Cel i wynik:** proces zaczyna Gracz z Listy Gry w Grze z płatnością
poza serwisem. Kończy się Wpłatą „Potwierdzoną” albo rozliczeniem
gotówką na miejscu (Wpłata zostaje „Do zapłaty”).

**Przebieg:** Gracz otwiera Grę (A1) i widzi kwotę oraz dane do przelewu
(A2, [WO-12-1](#wo-12-1)). Przy gotówce (D1) rozlicza się z
Organizatorem na miejscu (A3, decyzja [110](#d-110)). Przy BLIK-u wysyła
przelew poza serwisem (A4) i zaznacza „Wysłałem” (A5,
[WO-12-3](#wo-12-3)), a K2 zmienia status na „Czeka na potwierdzenie”
(A6). Organizator sprawdza wpływ na koncie (A7). Gdy pieniądze doszły
(D2), potwierdza Wpłatę świadomym gestem (A9, [WO-11-6](#wo-11-6)), a K2
zmienia status na „Potwierdzona” (A14). Gdy nie doszły, oznacza Wpłatę
jako niepotwierdzoną (A8); K2 zmienia status (A10) i wysyła Graczowi
wiadomość e-mail (A11, [WO-11-2](#wo-11-2)). Gracz sprawdza przelew
(A12): jeśli go nie wysłał (D3), wysyła BLIK-a ponownie (A13), a potem
znów zaznacza „Wysłałem” ([WO-12-5](#wo-12-5)).

**Uproszczenia:** cofanie pomyłek (decyzje [117](#d-117), [121](#d-121))
i potwierdzenie Wpłaty bez zaznaczenia „Wysłałem” ([WO-11-3](#wo-11-3))
nie są pokazane.

<img src="diagramy/AD-04_rozliczenie_wplaty_poza_serwisem.drawio.svg"
style="width:5.83333in;height:7.10808in" />

Rysunek 10. AD-04 – diagram aktywności „Rozliczenie Wpłaty poza
serwisem”

Plik źródłowy: AD-04_rozliczenie_wplaty_poza_serwisem.drawio.svg
(draw.io).

## AD-05 Rozliczenie Gry z płatnością online

**Historie:**
[HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz),
[HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki),
[HU-16](#hu-16-zapisz-się-na-listę-rezerwową),
[HU-32](#hu-32-rozpatrz-zgłoszenie), [HU-33](#hu-33-rozstrzygnij-sprawę)
(system docelowy, priorytet średni).

**Cel i wynik:** proces zaczyna upływ czasu – godzina rozpoczęcia Gry.
Kończy się Wypłatą „Zrealizowaną”, Wypłatą czekającą na wyjaśnienie
nieudanego przelewu albo – gdy Sprawa ustali, że Gra się nie odbyła –
zwrotem Wpłat Graczom.

**Przebieg:** O godzinie rozpoczęcia Gry (T1) K2 zmienia stan Gry na
„Rozpoczęta” (A1) i tworzy Wypłatę w stanie „Czeka na realizację” (A2,
decyzja [67](#d-67)). Jeśli są rezerwowi bez awansu albo Nadwyżka (D1),
K2 ustawia ich Wpłaty na „Do zwrotu” (A3; [WO-16-7](#wo-16-7), decyzje
[68](#d-68), [152](#d-152)), a Z1 zwraca pieniądze (A4,
[HU-13](#hu-13-dowiedz-się-o-zwrocie-nadwyżki)). 24 godziny po
rozpoczęciu (T2), jeśli nie czeka Zgłoszenie „Gra się nie odbyła” (D2),
K2 zleca przelew Wypłaty (A9, [WO-09-4](#wo-09-4)). Gdy Zgłoszenie
czeka, Administrator je rozpatruje (A5, D3); jeśli do 48 godzin od
rozpoczęcia nie podejmie decyzji (T3), obszar przerywalny kończy
oczekiwanie i Wypłata jest zlecana ([WO-09-5](#wo-09-5)). Zasadne
Zgłoszenie prowadzi do otwarcia Sprawy (A6) i zawieszenia Wypłaty (A7,
[WO-32-5](#wo-32-5)). Administrator rozstrzyga Sprawę (A8, D4): Wypłata
zostaje zlecona albo anulowana, a Wpłaty wracają do Graczy (A10, A11;
[WO-33-2](#wo-33-2), [WO-33-3](#wo-33-3)). Z1 wykonuje przelew (A12);
przy nieudanym przelewie (D5) Organizator dostaje wiadomość e-mail (A13,
[WO-09-8](#wo-09-8)), a przy udanym K2 oznacza Wypłatę jako
„Zrealizowaną” (A14). Zdarzenia czasowe T1–T3 obsługuje harmonogram
zadań K5 (tabela
[ARCH-3](#tabela-arch-3.-zadania-uruchamiane-upływem-czasu)).

**Uproszczenia:** wysłanie Zgłoszenia przez Gracza
([HU-30](#hu-30-zgłoś-grę-albo-konto)) nie ma osobnego toru; diagram
zaczyna się od stanu, w którym Zgłoszenie czeka albo nie.

<img src="diagramy/AD-05_rozliczenie_gry_online.drawio.svg"
style="width:4.80315in;height:8.88329in" />

Rysunek 11. AD-05 – diagram aktywności „Rozliczenie Gry z płatnością
online”

Plik źródłowy: AD-05_rozliczenie_gry_online.drawio.svg (draw.io).

## AD-06 Odwołanie Gry

**Historie:** [HU-04](#hu-04-odwołaj-grę),
[HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry).

**Cel i wynik:** proces zaczyna Organizator, który nie może
przeprowadzić Gry. Kończy się Grą w stanie „Odwołana”, Wpłatami
ustawionymi do zwrotu i wiadomością o odwołaniu do Graczy z obu list.

**Przebieg:** Organizator wybiera odwołanie Gry (A1). Odwołać można
tylko Grę „Zaplanowaną” (D1, A2; [WO-04-9](#wo-04-9)). Organizator może
podać powód (A3). Jeśli Gra ma Wpłaty „Czeka na potwierdzenie” (D2),
Organizator najpierw rozstrzyga każdą z nich (A4, [WO-04-10](#wo-04-10),
decyzja [108](#d-108)). K2 zmienia stan Gry na „Odwołana”, a Zapisy
zostają w swoich stanach (A5, decyzja [38](#d-38)). Przy płatności
online (D3) K2 przerywa płatności w toku i ustawia opłacone Wpłaty na
„Do zwrotu” (A6; [WO-04-1](#wo-04-1), [WO-04-4](#wo-04-4)), Z1 zwraca je
Graczom (A8), a prowizja operatora płatności zapisuje się jako zaległość
Organizatora (A9, [WO-04-12](#wo-04-12)). Przy płatności poza serwisem
K2 ustawia Wpłaty „Potwierdzona” na „Do zwrotu” (A7,
[WO-04-11](#wo-04-11)). Na końcu K2 wysyła wiadomość o odwołaniu Graczom
z Listy Gry i Listy rezerwowej (A10), a Gracze dostają ją z powodem,
jeśli Organizator go podał (A11,
[HU-23](#hu-23-dowiedz-się-o-odwołaniu-gry)).

**Uproszczenia:** Wpłata Gracza, który wypisał się po Okresie zwrotu,
zostaje „Opłacona” ([WO-04-1](#wo-04-1), decyzja [37](#d-37)); diagram
pokazuje to jako część akcji A6.

<img src="diagramy/AD-06_odwolanie_gry.drawio.svg"
style="width:5.83333in;height:6.2198in" />

Rysunek 12. AD-06 – diagram aktywności „Odwołanie Gry”

Plik źródłowy: AD-06_odwolanie_gry.drawio.svg (draw.io).

# 5. Architektura systemu

Architekturę systemu przedstawiono na rys. ARCH-01 (diagram kontenerów
C4). Kody elementów i relacji są używane w tabelach poniżej oraz w
torach diagramów aktywności
[AD-01](#ad-01-utworzenie-i-udostępnienie-gry)–[AD-06](#ad-06-odwołanie-gry).

<img src="diagramy/ARCH-01_diagram_kontenerow_C4.drawio.svg"
style="width:5.83333in;height:3.16872in" />

Rysunek 13. ARCH-01 – diagram kontenerów systemu TeamUp (notacja C4,
poziom 2)

Plik źródłowy: ARCH-01_diagram_kontenerow_C4.drawio.svg (draw.io).

## Opis architektury

Cała logika biznesowa systemu znajduje się w serwerze aplikacji K2,
napisanym w Next.js i uruchamianym na platformie Vercel. Przez K2
przechodzą wszystkie operacje zmieniające stan, takie jak zapis na Grę,
wypisanie, potwierdzenie Wpłaty czy odwołanie Gry, a także odczyty
danych. Aplikacja webowa K1 nie zmienia danych w bazie bezpośrednio,
tylko wywołuje akcje i pobiera strony z K2 (R4). K2 renderuje strony po
stronie serwera, dzięki czemu robot Facebooka (Z4) może zbudować podgląd
linku do Gry wklejonego w Messengerze lub na grupie (R15).

Wyjątkiem jest logowanie. Aplikacja webowa K1 komunikuje się
bezpośrednio z usługą uwierzytelniania K3 (Supabase Auth, R5), która
obsługuje logowanie kodem z wiadomości e-mail oraz przez Google (Z3,
R13), a w systemie docelowym także przez Facebooka (Z4, R14). K2 jedynie
weryfikuje sesję użytkownika (R6). Korzystanie z gotowej usługi
uwierzytelniania oznacza, że nie trzeba pisać własnej logiki logowania,
co zmniejsza ryzyko błędów bezpieczeństwa. Reguły Row Level Security w
bazie K4 nie zawierają logiki biznesowej: blokują zapisy wykonywane
bezpośrednio z przeglądarki i stanowią dodatkową warstwę zabezpieczeń.
Żadna historia użytkownika nie wymaga aktualizacji danych na żywo. Jeśli
w przyszłości zostanie dodany czat, przeglądarka mogłaby odczytywać
zmiany bezpośrednio z bazy, a reguły RLS decydowałyby, kto może je
zobaczyć.

Baza danych K4 (PostgreSQL w Supabase) przechowuje dane systemu i
pilnuje ograniczeń integralności, np. jednego Zapisu na Gracza na Grę
(decyzja [89](#d-89)). Operacje wymagające spójności, takie jak zapis na
ostatnie wolne miejsce, K2 wykonuje w jednej transakcji (R7), dzięki
czemu dwie osoby zapisujące się w tej samej chwili nie mogą zająć
jednego miejsca (decyzja [16](#d-16)). Kroki uruchamiane upływem czasu,
a nie działaniem użytkownika, obsługuje harmonogram zadań K5 (Supabase
Cron). K5 co minutę wywołuje endpoint zadań w K2 (R8). Terminy zadań są
zapisane w K4, a logika zadań znajduje się w K2 (tabela
[ARCH-3](#tabela-arch-3.-zadania-uruchamiane-upływem-czasu)).

Z systemami zewnętrznymi komunikuje się głównie K2. Przy płatności
online K2 zakłada płatność, zwrot albo przelew u operatora płatności Z1
(Stripe Connect, R9), a wynik operacji Z1 przekazuje asynchronicznie do
K2 (R10). K2 weryfikuje podpis tego komunikatu przed zmianą statusu
Wpłaty lub Wypłaty. Wiadomości e-mail z historii użytkownika K2 wysyła
przez serwis e-mail Z2 (R11). Są dwa wyjątki: kody logowania wysyła
przez ten sam serwis usługa uwierzytelniania K3 (R12), a kafelki mapy
aplikacja webowa K1 pobiera bezpośrednio z usługi map Z5 (R16).
Współrzędne Obiektu sportowego K2 pobiera z usługi geokodowania Z6
jednorazowo, gdy Organizator poda własny adres, i zapisuje je w K4 (R17,
decyzja [141](#d-141)). Takie użycie mieści się w zasadach darmowych
usług opartych na OpenStreetMap (limit zapytań, zakaz podpowiadania
adresu w trakcie pisania).

Wybrano jedną aplikację serwerową (monolit modułowy) zamiast osobnych
usług. System ma wiele reguł przejść między stanami Gry, Zapisu, Wpłaty
i Wypłaty (tabele stanów w Słowniku, 166 decyzji projektowych). Te
reguły muszą być w jednym miejscu, żeby dało się je sprawdzić,
przetestować i diagnozować błędy. Odpowiada to też skali projektu:
system tworzy jeden autor, a liczba użytkowników na początku będzie
niewielka. Logika w K2 jest dostępna przez endpointy, więc ewentualna
aplikacja mobilna mogłaby z nich korzystać bez przepisywania reguł.
Technologie wybrano ze względu na jeden język (TypeScript) po stronie
przeglądarki i serwera, gotowe uwierzytelnianie (Supabase Auth) oraz
relacyjną bazę PostgreSQL (decyzje [4](#d-4) i [149](#d-149)).

## Tabela ARCH-1. Elementy architektury

| Kod | Nazwa              | Typ (C4)                            | Technologia                                                 | Odpowiedzialność                                                                                                                                                                         |
|-----|--------------------|-------------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| U1  | Gracz              | Osoba                               | –                                                           | Zapisuje się na Gry i Listę rezerwową, wypisuje się, płaci, przegląda swoje Gry, zgłasza nieprawidłowości.                                                                               |
| U2  | Organizator        | Osoba                               | –                                                           | Tworzy Gry i Serie Gier, udostępnia link, usuwa Graczy, potwierdza Wpłaty, odwołuje Gry, podłącza Rachunek do Wypłat.                                                                    |
| U3  | Administrator      | Osoba                               | –                                                           | Rozpatruje Zgłoszenia, prowadzi i rozstrzyga Sprawy w panelu administratora.                                                                                                             |
| K1  | Aplikacja webowa   | Kontener (aplikacja w przeglądarce) | React, TypeScript (komponenty Next.js)                      | Interfejs dla wszystkich ról, w tym panel administratora; logowanie przez K3; wyświetlanie mapy. Nie zmienia danych w bazie bezpośrednio.                                                |
| K2  | Serwer aplikacji   | Kontener (aplikacja serwerowa)      | Next.js (TypeScript) na Vercel                              | Cała logika biznesowa (Gry, Serie, Zapisy, Wpłaty, Wypłaty, Zgłoszenia, Sprawy), renderowanie stron, endpoint zadań wywoływany przez K5, obsługa webhooka Z1, wysyłka wiadomości e-mail. |
| K3  | Uwierzytelnianie   | Kontener (usługa)                   | Supabase Auth                                               | Konta, logowanie kodem z wiadomości e-mail, logowanie przez Google i Facebooka (OAuth), sesje na wielu urządzeniach.                                                                     |
| K4  | Baza danych        | Kontener (magazyn danych)           | PostgreSQL w Supabase                                       | Trwałe przechowywanie danych, ograniczenia integralności, terminy zadań; reguły RLS blokujące bezpośrednie zapisy.                                                                       |
| K5  | Harmonogram zadań  | Kontener (usługa)                   | Supabase Cron (pg_cron)                                     | Wywoływanie endpointu zadań w K2 co minutę.                                                                                                                                              |
| Z1  | Operator płatności | System zewnętrzny                   | Stripe Connect (REST API)                                   | Operator płatności z historii użytkownika: płatności online, zwroty, weryfikacja Rachunków do Wypłat, przelewy Wypłat, komunikaty o wyniku operacji.                                     |
| Z2  | Serwis e-mail      | System zewnętrzny                   | Resend (SMTP), decyzja [175](#d-175)                        | Dostarczanie kodów logowania i wiadomości e-mail z historii użytkownika.                                                                                                                 |
| Z3  | Google             | System zewnętrzny                   | Google OAuth 2.0                                            | Logowanie przez Google.                                                                                                                                                                  |
| Z4  | Facebook (Meta)    | System zewnętrzny                   | Facebook Login (OAuth 2.0), robot Open Graph                | Logowanie przez Facebooka (system docelowy, decyzja [148](#d-148)); pobieranie podglądu linku do Gry.                                                                                    |
| Z5  | Usługa map         | System zewnętrzny                   | Kafelki OpenStreetMap (dostawca wybierany przed wdrożeniem) | Podkład mapy dla Katalogu Gier ([HU-29](#hu-29-znajdź-grę)).                                                                                                                             |
| Z6  | Geokodowanie       | System zewnętrzny                   | Nominatim albo płatny dostawca                              | Zamiana adresu Obiektu sportowego na współrzędne.                                                                                                                                        |

## Tabela ARCH-2. Relacje

| Kod | Od → Do | Opis                                                                  | Protokół                     |
|-----|---------|-----------------------------------------------------------------------|------------------------------|
| R1  | U1 → K1 | Gracz korzysta z aplikacji                                            | HTTPS                        |
| R2  | U2 → K1 | Organizator korzysta z aplikacji                                      | HTTPS                        |
| R3  | U3 → K1 | Administrator korzysta z panelu administratora                        | HTTPS                        |
| R4  | K1 → K2 | Wywołuje akcje zmieniające stan i pobiera strony z danymi             | HTTPS (Server Actions, JSON) |
| R5  | K1 → K3 | Loguje użytkownika (kod e-mail, przekierowanie OAuth), odświeża sesję | HTTPS                        |
| R6  | K2 → K3 | Weryfikuje sesję i tożsamość użytkownika                              | HTTPS, token JWT             |
| R7  | K2 → K4 | Odczyt i zapis danych, transakcje                                     | SQL (biblioteka ORM)         |
| R8  | K5 → K2 | Wywołuje endpoint zadań co minutę                                     | HTTPS                        |
| R9  | K2 → Z1 | Zakłada płatności, zwroty i przelewy Wypłat                           | REST/HTTPS, JSON             |
| R10 | Z1 → K2 | Przesyła status płatności, zwrotu, przelewu i Rachunku do Wypłat      | Webhook HTTPS (podpisany)    |
| R11 | K2 → Z2 | Wysyła wiadomości e-mail                                              | SMTP/TLS                     |
| R12 | K3 → Z2 | Wysyła kody logowania                                                 | SMTP/TLS                     |
| R13 | K3 → Z3 | Uwierzytelnia przez Google                                            | OAuth 2.0 / OpenID Connect   |
| R14 | K3 → Z4 | Uwierzytelnia przez Facebooka                                         | OAuth 2.0                    |
| R15 | Z4 → K2 | Pobiera stronę Gry, żeby zbudować podgląd linku                       | HTTPS, znaczniki Open Graph  |
| R16 | K1 → Z5 | Pobiera kafelki mapy                                                  | HTTPS                        |
| R17 | K2 → Z6 | Zamienia adres na współrzędne                                         | HTTPS, REST                  |

## Tabela ARCH-3. Zadania uruchamiane upływem czasu

Zdarzenia wywołane działaniem użytkownika (np. wypisanie i
natychmiastowy awans z Listy rezerwowej, [WO-16-6](#wo-16-6)) K2
obsługuje od razu, w tym samym żądaniu. Poniższe zdarzenia wywołuje
upływ czasu, więc obsługuje je endpoint zadań wywoływany przez K5. Każde
zadanie zostawia w K4 ślad wykonania, żeby kolejne wywołanie nie
powtórzyło go.

| Zadanie                                                                                                                      | Termin zapisany w K4                 | Co robi K2                                                                                                                                                                                                                                                                                                       | Ślad wykonania                      |
|------------------------------------------------------------------------------------------------------------------------------|--------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| Wygaśnięcie zapisu tymczasowego ([WO-15-5](#wo-15-5), [WO-16-5](#wo-16-5))                                                   | „Ważny do” = chwila zapisu + 2 min   | Usuwa Zapis (i niedokończoną Wpłatę, decyzja [39](#d-39)); jeśli na Liście rezerwowej ktoś czeka, awansuje pierwszego i wysyła e-mail ([WO-21-1](#wo-21-1)). Liczenie wolnych miejsc pomija wygasłe zapisy, a nowy zapis najpierw obsługuje wygasłe zapisy tej Gry w tej samej transakcji (decyzja [16](#d-16)). | Usunięty Zapis                      |
| Rozpoczęcie Gry (decyzje [67](#d-67), [68](#d-68))                                                                           | Termin Gry                           | Zmienia stan Gry na „Rozpoczęta”, tworzy Wypłatę „Czeka na realizację”, ustawia do zwrotu Wpłaty rezerwowych bez awansu ([WO-16-7](#wo-16-7)) i Nadwyżkę (z udziałem Organizatora, gdy gra) i zleca zwroty w Z1.                                                                                                 | Stan Gry „Rozpoczęta”               |
| Zlecenie przelewu Wypłaty ([HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz), decyzje [72](#d-72), [74](#d-74)) | Termin Gry + 24 h, najpóźniej + 48 h | Jeśli nie czeka Zgłoszenie „Gra się nie odbyła”, zleca przelew w Z1.                                                                                                                                                                                                                                             | Stan Wypłaty „W trakcie realizacji” |
| Przypomnienie o niepełnym składzie ([HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą))                              | Termin Gry − 24 h                    | Jeśli Gra utworzona ≥ 3 dni wcześniej i skład niepełny, wysyła e-mail do Organizatora.                                                                                                                                                                                                                           | Znacznik „przypomnienie wysłane”    |
| Utworzenie kolejnej Gry z Serii ([HU-03](#hu-03-włącz-serię-gier))                                                           | Termin następnej Gry − wyprzedzenie  | Tworzy Grę o tych samych danych obowiązkowych; opcjonalnie e-mail do Organizatora ([WO-03-7](#wo-03-7)).                                                                                                                                                                                                         | Data, do której Seria utworzyła Gry |

Koniec czasowej blokady Konta i przedawnienie zaległości Organizatora
(decyzja [153](#d-153)) nie wymagają zadania: K2 porównuje zapisaną datę
z bieżącą chwilą przy każdym odczycie Konta albo przy liczeniu potrąceń
z Wypłaty.

# 6. Dziennik decyzji

Wszystkie decyzje od 16.11.2026 w jednej tabeli. „Ustalone” oznacza
decyzję obowiązującą; „Hipoteza”, „Wstępne” i „Do potwierdzenia” czekają
na sprawdzenie w pilotażu albo w drugiej iteracji. Jeśli późniejsza
decyzja zmieniła albo domknęła wcześniejszą, kolumna Status to wskazuje.
Pojęcie „Informacje praktyczne” nazywa się od decyzji [156](#d-156)
„Informacje dodatkowe”; nazwa jest zmieniona w całym dokumencie, także
we wcześniejszych decyzjach.

| Nr                                         | Data  | Decyzja                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Uzasadnienie                                                                                                                                                                                                                                                                                                                                                         | Źródło                                                                                                                                                                                                                                                             | Status                                                                                                              |
|--------------------------------------------|-------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------|
| <span id="d-1" class="anchor"></span>1     | 16.11 | Jeden aktor Gracz zamiast „gracza z ekipy” i „gracza z Facebooka”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Obaj wchodzą tym samym linkiem i mogą to samo; pierwszeństwo stałej ekipy wynika z tego, kiedy link do niej trafia.                                                                                                                                                                                                                                                  | [O3](TeamUp-zalacznik-A.docx#o3) (post na grupę we wtorek, na Facebooka w środę)                                                                                                                                                                                   | Ustalone                                                                                                            |
| 2                                          | 16.11 | Organizator jest osobnym aktorem, ale ma to samo Konto co Gracz.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Organizator i Gracz chcą od systemu czegoś innego; ta sama osoba może pełnić obie role.                                                                                                                                                                                                                                                                              | [O3](TeamUp-zalacznik-A.docx#o3) organizuje i gra                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-3" class="anchor"></span>3     | 16.11 | Konto powstaje przy pierwszym potwierdzonym zapisie; Organizator musi mieć Konto przed utworzeniem Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Pierwszy zapis bez osobnej rejestracji obniża tarcie; potwierdzony e-mail ogranicza boty i zmyślone Gry.                                                                                                                                                                                                                                                             | Dziś zapis to jeden komentarz lub reakcja                                                                                                                                                                                                                          | Ustalone                                                                                                            |
| <span id="d-4" class="anchor"></span>4     | 16.11 | Supabase zamiast własnego API.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Wybór technologii przy pełnej odpowiedzialności za kod.                                                                                                                                                                                                                                                                                                              | Ustalenie z promotorem                                                                                                                                                                                                                                             | Ustalone                                                                                                            |
| <span id="d-5" class="anchor"></span>5     | 16.11 | Zapis dotyczy pojedynczej Gry, a nie serii.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | W różnych tygodniach dostępni są różni gracze tej samej ekipy.                                                                                                                                                                                                                                                                                                       | [OB2](TeamUp-zalacznik-A.docx#ob2) (pełny skład z samej grupy w 4 z 19 tygodni); [O3](TeamUp-zalacznik-A.docx#o3) (8–9 osób jesienią); [W13](TeamUp-zalacznik-A.docx#w13)                                                                                          | Ustalone                                                                                                            |
| 6                                          | 16.11 | Najpierw powstaje Gra, potem Organizator może utworzyć z niej Serię Gier.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Musi istnieć Gra, którą się powtarza; kolejne Gry kopiują jej dane.                                                                                                                                                                                                                                                                                                  | [O4](TeamUp-zalacznik-A.docx#o4) („kopiuj-wklej i zmiana daty”)                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-7" class="anchor"></span>7     | 16.11 | Logowanie w MVP: e-mail i kod oraz Google w zwykłej przeglądarce; hasło jako uzupełnienie Konta w drugiej iteracji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Logowanie kodem i tak zostaje dla Kont bez hasła; hasło da się dodać później. Częstość logowania do zmierzenia w pilotażu.                                                                                                                                                                                                                                           | Brak danych w badaniach                                                                                                                                                                                                                                            | Do potwierdzenia; zmieniona decyzją [176](#d-176)                                                                   |
| <span id="d-8" class="anchor"></span>8     | 18.11 | Dokumentacja opisuje system docelowy; priorytet wysoki oznacza MVP.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Wymóg promotora.                                                                                                                                                                                                                                                                                                                                                     | Promotor                                                                                                                                                                                                                                                           | Ustalone                                                                                                            |
| <span id="d-9" class="anchor"></span>9     | 18.11 | Organizator wybiera Tryb płatności Gry: online (sugerowany) albo poza serwisem; tryby się nie mieszają. Płatność poza serwisem z potwierdzaniem przez Organizatora zostaje w systemie docelowym.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Nie każdy organizator założy konto w Stripe; mieszanie trybów komplikuje interfejs. Poza serwisem i gotówka: priorytet wysoki; online: średni lub niski.                                                                                                                                                                                                             | [O3](TeamUp-zalacznik-A.docx#o3) i [G1](TeamUp-zalacznik-A.docx#g1) (BLIK), dokumentacja Stripe Connect                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-10" class="anchor"></span>10   | 18.11 | Gra na ustawienia ma priorytet niski i nie zmienia teraz rdzenia; jej historie powstaną po rozmowie z [O2](TeamUp-zalacznik-A.docx#o2).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Jedno źródło w badaniach; dużo niewiadomych.                                                                                                                                                                                                                                                                                                                         | [O2](TeamUp-zalacznik-A.docx#o2)                                                                                                                                                                                                                                   | Ustalone; historie w drugiej iteracji (decyzja [159](#d-159))                                                       |
| 11                                         | 18.11 | Zapis zostaje po wypisaniu w stanie „Wypisany”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Organizator może rozliczyć późną rezygnację; zostaje ślad zamiast pustego miejsca.                                                                                                                                                                                                                                                                                   | [O2](TeamUp-zalacznik-A.docx#o2), [O4](TeamUp-zalacznik-A.docx#o4) (późne rezygnacje)                                                                                                                                                                              | Ustalone                                                                                                            |
| <span id="d-12" class="anchor"></span>12   | 18.11 | W Grze z płatnością online Wpłata jest warunkiem miejsca, a miejsce jest trzymane na czas płacenia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Model jak w Koleo: dwie osoby nie zapłacą za jedno miejsce; przedpłata zobowiązuje.                                                                                                                                                                                                                                                                                  | Porównanie z Koleo i piłkanahali; [KON-1](TeamUp-zalacznik-A.docx#kon-1)                                                                                                                                                                                           | Ustalone                                                                                                            |
| <span id="d-13" class="anchor"></span>13   | 18.11 | Rezerwowy płaci przy wpisaniu się na Listę rezerwową, a jeśli nie awansuje, Wpłata wraca.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Awans może być natychmiastowy i automatyczny; kwoty 20–30 zł nie są dużym zamrożeniem.                                                                                                                                                                                                                                                                               | Doświadczenie autora jako gracza                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-14" class="anchor"></span>14   | 18.11 | Trzymane miejsca widzą inni tylko jako liczbę („1 osoba w trakcie zapisu”); imię pojawia się po potwierdzeniu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Organizator nie ma co zrobić z danymi niepotwierdzonej osoby; minimalizacja danych (RODO).                                                                                                                                                                                                                                                                           | Decyzja z karty projektu                                                                                                                                                                                                                                           | Ustalone (22.11)                                                                                                    |
| 15                                         | 18.11 | Wypisanie z Listy rezerwowej też prowadzi do stanu „Wypisany”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Zwrot Wpłaty musi być do czegoś przypisany; jednolity model.                                                                                                                                                                                                                                                                                                         | –                                                                                                                                                                                                                                                                  | Ustalone (22.11)                                                                                                    |
| <span id="d-16" class="anchor"></span>16   | 22.11 | Zostaje trzymanie miejsca zamiast zasady „kto pierwszy potwierdzi”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Licznik nie spada poniżej zera; zwolnione trzymane miejsce trafia do pierwszego rezerwowego; nikt nie płaci za miejsce, którego nie dostanie.                                                                                                                                                                                                                        | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-17" class="anchor"></span>17   | 22.11 | Okres zwrotu wybiera Organizator z listy: 24 h, 12 h, 6 h, 3 h przed Grą albo do rozpoczęcia Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Organizator decyduje o swoich kosztach, a stała lista chroni Gracza przed podejrzanymi terminami; Gracz uczy się, że późna rezygnacja ma konsekwencje.                                                                                                                                                                                                               | [O2](TeamUp-zalacznik-A.docx#o2) (ocena każdego przypadku), [O4](TeamUp-zalacznik-A.docx#o4) (dzielenie kosztu)                                                                                                                                                    | Ustalone                                                                                                            |
| 18                                         | 22.11 | Okres zwrotu nie dotyczy Listy rezerwowej: wypisanie z rezerwy zawsze oznacza zwrot.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Wpłata rezerwowego to zamrożenie środków; wypisanie z rezerwy nie zmienia sytuacji Organizatora.                                                                                                                                                                                                                                                                     | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-19" class="anchor"></span>19   | 22.11 | Awans po Okresie zwrotu pozostaje automatyczny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Gracz zna Okres zwrotu przed zapisem; Wpłata filtruje osób niezdecydowanych; Gracz sam odpowiada za opuszczenie rezerwy.                                                                                                                                                                                                                                             | Hipoteza do sprawdzenia w pilotażu                                                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-20" class="anchor"></span>20   | 22.11 | Przed zapisem na Listę rezerwową Gracz widzi Okres zwrotu i informację o automatycznym awansie.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Decyzja [19](#d-19) działa tylko wtedy, gdy Gracz zna konsekwencje.                                                                                                                                                                                                                                                                                                  | Karta projektu (zasady widoczne przy zapisie)                                                                                                                                                                                                                      | Ustalone; rozszerzona decyzją [106](#d-106) (prowizja, „Powiadom mnie”)                                             |
| <span id="d-21" class="anchor"></span>21   | 22.11 | Organizator widzi wypisanych i usuniętych Graczy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Potrzebne do rozliczeń.                                                                                                                                                                                                                                                                                                                                              | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| 22                                         | 22.11 | Usunięcie przez Organizatora prowadzi do osobnego stanu „Usunięty”; powód jest opcjonalny.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Przy rozliczeniu Organizator musi odróżnić usuniętych od wypisanych; Gracz powinien móc poznać powód.                                                                                                                                                                                                                                                                | [O3](TeamUp-zalacznik-A.docx#o3) (usunięcie zbyt emocjonalnego gracza)                                                                                                                                                                                             | Ustalone                                                                                                            |
| <span id="d-23" class="anchor"></span>23   | 22.11 | Usunięcie Gracza w Grze z płatnością online oznacza zawsze zwrot Wpłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | To decyzja Organizatora, więc i jego koszt.                                                                                                                                                                                                                                                                                                                          | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-24" class="anchor"></span>24   | 22.11 | W Grze z płatnością poza serwisem obowiązuje Termin wpłaty; po nim Organizator może usunąć Gracza, a o zwrocie przy wypisaniu decyduje poza aplikacją.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Organizator ma pieniądze przed Grą i sam decyduje o zwrotach; przy gotówce nie ma czego zwracać.                                                                                                                                                                                                                                                                     | Decyzja z karty projektu (ręczne usunięcie po terminie)                                                                                                                                                                                                            | Zastąpiona decyzją [151](#d-151) (Termin wpłaty usunięty)                                                           |
| <span id="d-25" class="anchor"></span>25   | 22.11 | [HU-19](#hu-19-wypisz-się-z-listy-gry) i [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej) to osobne historie.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Wypisanie z Listy Gry może nieść koszt, a wypisanie z rezerwy nie zobowiązuje.                                                                                                                                                                                                                                                                                       | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| 26                                         | 22.11 | Informacja o awansie i o usunięciu: e-mail w ciągu 3 minut.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Gra może zaczynać się za godzinę; e-mail mają wszyscy Gracze.                                                                                                                                                                                                                                                                                                        | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-27" class="anchor"></span>27   | 22.11 | Zmiana terminu, miejsca, Ceny lub Okresu zwrotu nie jest możliwa: Organizator odwołuje Grę i tworzy nową.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Taka zmiana sprawiłaby, że Gracz nagle jest na Grze, na którą się nie zapisywał.                                                                                                                                                                                                                                                                                     | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-28" class="anchor"></span>28   | 22.11 | Organizator może edytować dane informacyjne Gry (dziś: Informacje dodatkowe – dojazd, parking, wejście na obiekt, sektor boiska, opis Organizatora).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Nie zmieniają warunków udziału, a odwoływanie Gry z powodu literówki byłoby nieproporcjonalne.                                                                                                                                                                                                                                                                       | [G1](TeamUp-zalacznik-A.docx#g1)–[G3](TeamUp-zalacznik-A.docx#g3) (pytania o halę)                                                                                                                                                                                 | Ustalone                                                                                                            |
| 29                                         | 22.11 | O odwołaniu Gry decyduje Organizator; brak automatycznego odwołania przy zbyt małej liczbie chętnych.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Organizatorzy grają w niepełnym składzie i dzielą koszt brakujących osób.                                                                                                                                                                                                                                                                                            | [O3](TeamUp-zalacznik-A.docx#o3) (8–9 osób zimą), [O4](TeamUp-zalacznik-A.docx#o4) (podział kosztu)                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-30" class="anchor"></span>30   | 23.11 | Model Ceny: Organizator podaje koszt wynajmu obiektu i limit miejsc, opcjonalnie minimalną liczbę Graczy. Bez minimum Cena = koszt wynajmu obiektu / limit miejsc (ryzyko pustych miejsc ponosi Organizator). Z minimum Cena = koszt wynajmu obiektu / minimum; jeśli zapisze się więcej osób, Nadwyżka wraca do Graczy po Grze. W płatności poza serwisem te same zasady, a aplikacja wylicza Organizatorowi kwotę zwrotu na osobę. TeamUp nie pobiera własnej prowizji; Gracz nigdy nie płaci więcej niż jego Składka (plus ewentualna prowizja operatora płatności).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Niska i jasna Cena jako przewaga nad piłkanahali, które liczy Cenę od minimum, a Nadwyżka jest prowizją serwisu. Organizator sam wybiera poziom ryzyka. Brak prowizji nie wymaga prowadzenia działalności na start. Do sprawdzenia w architekturze: koszt wielu małych zwrotów u operatora płatności.                                                                | Analiza piłkanahali (modele STANDARD i NA MEDAL; ta sama hala: 29,29 zł przy minimum 8 vs 12,50 zł u [O3](TeamUp-zalacznik-A.docx#o3) przy 12 osobach); [O3](TeamUp-zalacznik-A.docx#o3), [O4](TeamUp-zalacznik-A.docx#o4); [KON-1](TeamUp-zalacznik-A.docx#kon-1) | Hipoteza do sprawdzenia z [O3](TeamUp-zalacznik-A.docx#o3) i [O4](TeamUp-zalacznik-A.docx#o4); przy płatności poza serwisem zmieniona decyzją [179](#d-179) |
| 31                                         | 23.11 | Okres zwrotu jest opcjonalny: jeśli Organizator go nie wybierze, obowiązuje wartość domyślna.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Mniej pól przy tworzeniu Gry; Organizator może zmienić domyślną wartość z listy (decyzja [17](#d-17)).                                                                                                                                                                                                                                                               | –                                                                                                                                                                                                                                                                  | Ustalone; wartość domyślna: decyzja [34](#d-34)                                                                     |
| <span id="d-32" class="anchor"></span>32   | 23.11 | Termin wpłaty w płatności poza serwisem jest opcjonalny; Organizator może odznaczyć wpłaty po Grze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Często płaci się dopiero na miejscu.                                                                                                                                                                                                                                                                                                                                 | [OB2](TeamUp-zalacznik-A.docx#ob2), praktyka grup                                                                                                                                                                                                                  | Zastąpiona decyzją [151](#d-151)                                                                                    |
| <span id="d-33" class="anchor"></span>33   | 23.11 | Rodzaj składu (mieszany, damski, męski) jest obowiązkową cechą Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Unika nieporozumień i daje pewność osobom, które chcą dołączyć; tania poprawka (pole) według reguły z trackera.                                                                                                                                                                                                                                                      | Posty na grupie ([OB1](TeamUp-zalacznik-A.docx#ob1)): „Skład: mieszany”, „Skład damski”                                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-34" class="anchor"></span>34   | 23.11 | Domyślny Okres zwrotu kończy się 3 godziny przed rozpoczęciem Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Bliżej Gry praktycznie nie da się znaleźć zastępstwa, a nikt nie chce tracić pieniędzy za kogoś, kto rezygnuje w ostatniej chwili.                                                                                                                                                                                                                                   | [O2](TeamUp-zalacznik-A.docx#o2), [O4](TeamUp-zalacznik-A.docx#o4) (późne rezygnacje)                                                                                                                                                                              | Ustalone                                                                                                            |
| <span id="d-35" class="anchor"></span>35   | 23.11 | Cena dla Gracza jest zaokrąglana w górę do grosza.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Uczciwość wobec obu stron; przy gotówce zaokrąglenie mogą ustalić między sobą Gracz i Organizator.                                                                                                                                                                                                                                                                   | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-36" class="anchor"></span>36   | 23.11 | Gracz, który wypisał się po Okresie zwrotu, odzyskuje Wpłatę, jeśli jego miejsce zajmie ktoś inny (np. awans z Listy rezerwowej).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Zasada: Gracz traci Wpłatę tylko wtedy, gdy jego rezygnacja rzeczywiście kosztuje Organizatora. Późna rezygnacja nadal jest ryzykowna, ale daje drugą szansę komuś, kto musiał się wypisać.                                                                                                                                                                          | Decyzja [30](#d-30) (Gracz nie płaci więcej niż jego Składka)                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-37" class="anchor"></span>37   | 23.11 | Gracz, który wypisał się po Okresie zwrotu, nie odzyskuje Wpłaty, gdy Organizator później odwoła Grę; jego Wpłata częściowo pokrywa koszt wynajmu obiektu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Eliminuje sytuację, w której kilka późnych rezygnacji powoduje odwołanie, a koszt ponosi tylko Organizator. Przypadek uznany za rzadki, bo Okres zwrotu kończy się zwykle krótko przed Grą (zwykle nie wcześniej niż dzień).                                                                                                                                         | Rozumowanie własne; do sprawdzenia z [O3](TeamUp-zalacznik-A.docx#o3) i [O4](TeamUp-zalacznik-A.docx#o4): czy hala pobiera opłatę przy odwołaniu w dniu Gry                                                                                                        | Hipoteza                                                                                                            |
| <span id="d-38" class="anchor"></span>38   | 23.11 | Odwołanie zmienia stan Gry na „Odwołana”; Zapisy zostają w swoich stanach, a o zwrotach decyduje status Wpłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Odwołana jest Gra, a nie Gracz; to nie decyzja Gracza. Gra, Zapis i Wpłata odpowiadają na różne pytania.                                                                                                                                                                                                                                                             | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-39" class="anchor"></span>39   | 23.11 | Nieudana płatność albo upływ czasu na płatność: Wpłata jest usuwana razem z Zapisem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Zapis, do którego była przypisana, i tak jest usuwany; przechowywanie nieudanych wpłat nie daje żadnej wartości (minimalizacja danych).                                                                                                                                                                                                                              | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-40" class="anchor"></span>40   | 23.11 | Wpłata ma status „Częściowo zwrócona” dla zwrotu Nadwyżki przy Cenie liczonej od minimum.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Podstawa zwrotu Nadwyżki, gdy zapisze się więcej Graczy niż minimum (decyzja [30](#d-30)).                                                                                                                                                                                                                                                                           | –                                                                                                                                                                                                                                                                  | Zastąpiona decyzją [69](#d-69)                                                                                      |
| <span id="d-41" class="anchor"></span>41   | 23.11 | Nie można odwołać Gry, która już się rozpoczęła albo odbyła.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Inaczej Organizator mógłby po Grze zwrócić wszystkim pieniądze za Grę, która się odbyła.                                                                                                                                                                                                                                                                             | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-42" class="anchor"></span>42   | 23.11 | Odwołania Gry nie można cofnąć; zamiast tego Organizator dodaje nową Grę.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Gracze dostali już informację i zwroty; cofanie tych skutków byłoby skomplikowane i mylące.                                                                                                                                                                                                                                                                          | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-43" class="anchor"></span>43   | 23.11 | Seria Gier jest osobnym pojęciem: kolejne Gry powstają z Serii, każda jest zarządzana osobno, Informacje dodatkowe można zmienić „tylko w tej Grze” albo „w tej i przyszłych”, Serię można wyłączyć w dowolnej Grze, która do niej należy, a odwołanie dotyczy tylko jednej Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ustawienia Serii nie mogą zależeć od jednej Gry, bo ta może zostać odwołana; znany użytkownikom wzorzec kalendarza (wydarzenia cykliczne) i budzika (wybór dni).                                                                                                                                                                                                     | [O3](TeamUp-zalacznik-A.docx#o3) (stała hala co tydzień)                                                                                                                                                                                                           | Ustalone                                                                                                            |
| 44                                         | 23.11 | Organizator wybiera częstotliwość Serii (co tydzień, co określoną liczbę dni albo wybrane dni tygodnia) i wyprzedzenie; domyślne wyprzedzenie to 1 tydzień.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Jeden link na tydzień i mniej chaosu; niezdecydowani zapisują się 2–3 dni przed Grą (decyzja [5](#d-5)).                                                                                                                                                                                                                                                             | [O3](TeamUp-zalacznik-A.docx#o3) (ogłoszenie 2 dni przed Grą)                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-45" class="anchor"></span>45   | 23.11 | Seria Gier kończy się tylko przez wyłączenie albo opcjonalny dzień zakończenia ustawiony przez Organizatora; odwołanie Gry nie kończy Serii.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Przy wyprzedzeniu 1 tygodnia odwołanie jedynej przyszłej Gry (np. w święta) nie może przerywać Serii; dzień zakończenia jak w kalendarzu (np. koniec sezonu).                                                                                                                                                                                                        | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-46" class="anchor"></span>46   | 23.11 | Serie Gier są widoczne osobno wśród Gier Organizatora (osobny widok); z poziomu Serii można ją wyłączyć.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Czytelność przy wielu Seriach i pojedynczych Grach; możliwość wyłączenia Serii, gdy jej jedyna przyszła Gra jest odwołana (np. Seria co miesiąc z wyprzedzeniem 2 tygodni).                                                                                                                                                                                          | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| 47                                         | 23.11 | Organizator może włączyć wiadomość e-mail o każdej nowej Grze z Serii, z linkiem do udostępnienia; domyślnie wyłączona.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Organizator nie zapomina o Serii, a link dostaje wtedy, gdy go potrzebuje.                                                                                                                                                                                                                                                                                           | [O3](TeamUp-zalacznik-A.docx#o3) (cotygodniowe ogłoszenie)                                                                                                                                                                                                         | Ustalone                                                                                                            |
| <span id="d-48" class="anchor"></span>48   | 23.11 | Wiadomość o zmianie Informacji dodatkowych dostają Gracze z Listy Gry i z Listy rezerwowej.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Rezerwowy może w każdej chwili awansować i przyjść na obiekt.                                                                                                                                                                                                                                                                                                        | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-49" class="anchor"></span>49   | 23.11 | Żadnych danych obowiązkowych Gry (w tym limitu miejsc, poziomu i Trybu płatności Gry) nie można zmienić po jej utworzeniu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | To informacje istotne dla decyzji Gracza o zapisie; ich zmiana wprowadzałaby zbyt duży chaos organizacyjny. Rozszerza decyzję [27](#d-27).                                                                                                                                                                                                                           | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-50" class="anchor"></span>50   | 24.11 | W systemie jest zgłaszanie Gier i treści: obraźliwe teksty, podszywanie się pod kogoś i fałszywe Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Organizator może podać dane, połączyć konto do wypłat i ogłosić fałszywą Grę z płatnością online, a system nie zweryfikuje tego wcześniej. Mechanizm zgłaszania treści może też wynikać z DSA (art. 16) – do sprawdzenia.                                                                                                                                            | Uwaga promotora (24.11)                                                                                                                                                                                                                                            | Ustalone                                                                                                            |
| 51                                         | 24.11 | Zgłoszenia rozpatruje Administrator w panelu administratora; Gracze nie rozstrzygają ich sami.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Spór między Graczem a Organizatorem wymaga strony trzeciej. Zakres działań Administratora do ustalenia.                                                                                                                                                                                                                                                              | Uwaga promotora (24.11)                                                                                                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-52" class="anchor"></span>52   | 24.11 | Administrator ma dostęp do Gry, jej Zapisów i Wpłat także po odwołaniu lub zakończeniu Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Niezależnie od działań Organizatora da się ustalić, komu zwrócić pieniądze, a komu nie. Opiera się na tym, że Zapisy i Wpłaty zostają w swoich stanach (decyzja [38](#d-38)).                                                                                                                                                                                        | Decyzja [38](#d-38)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| 53                                         | 24.11 | Zachowanie na obiekcie nie jest przedmiotem zgłoszeń do Administratora; reaguje Organizator, usuwając Gracza z Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Organizator ma już to narzędzie ([HU-06](#hu-06-usuń-gracza-z-listy-gry)), a Administrator nie zna sytuacji na obiekcie.                                                                                                                                                                                                                                             | [O1](TeamUp-zalacznik-A.docx#o1) („dziwni ludzie”), [O3](TeamUp-zalacznik-A.docx#o3) (usunięcie gracza z grupy)                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-54" class="anchor"></span>54   | 24.11 | Organizator dostaje pieniądze z Wpłat dopiero 1 dzień po Grze; jest o tym informowany.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Do rozpoczęcia Gry skład i Wpłaty się zmieniają (wypisania, zwroty). Dodatkowy dzień daje czas na zgłoszenia fałszywej Gry, zanim pieniądze trafią do Organizatora. Organizatorzy i tak dziś zbierają pieniądze po zarezerwowaniu obiektu.                                                                                                                           | Decyzje [50](#d-50)–[52](#d-52); praktyka organizatorów ([O3](TeamUp-zalacznik-A.docx#o3) rozlicza się raz w miesiącu)                                                                                                                                             | Ustalone; do sprawdzenia w Stripe (wstrzymanie przelewu do konta Organizatora)                                      |
| <span id="d-55" class="anchor"></span>55   | 24.11 | Administrator jest osobnym aktorem systemu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | To nie jest rola zwykłego Konta, tylko operator serwisu z dostępem do panelu administratora i zgłoszeń.                                                                                                                                                                                                                                                              | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-56" class="anchor"></span>56   | 24.11 | Zgłoszenie zawiera powód; kilka zgłoszeń z tym samym powodem to sygnał dla Administratora, by przyjrzeć się Grze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Sam fakt zgłoszenia nie mówi, co jest nie tak. Ryzyko złośliwych zgłoszeń i sposób podejmowania decyzji do ustalenia.                                                                                                                                                                                                                                                | –                                                                                                                                                                                                                                                                  | Ustalone; przebieg: decyzje [63](#d-63), [73](#d-73)                                                                |
| <span id="d-57" class="anchor"></span>57   | 24.11 | Organizator dostaje Wpłaty tylko wtedy, gdy Gra się odbyła. Jeśli się nie odbyła, Gracze dostają zwrot niezależnie od powodu (także gdy obiekt był wynajęty).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Lustro zasady z decyzji [36](#d-36). Nieprzyjście Organizatora bez odwołania to w praktyce odwołanie, przy którym koszt wynajmu obiektu i tak ponosi Organizator (decyzje [38](#d-38), [41](#d-41)). Administrator rozstrzyga jedno pytanie: czy Gra się odbyła. Przypadki niejasne: decyzja indywidualna z uzasadnieniem. Sposób weryfikacji do ustalenia.          | Decyzje [36](#d-36), [38](#d-38), [41](#d-41), [54](#d-54)                                                                                                                                                                                                         | Ustalone; weryfikacja: decyzja [58](#d-58)                                                                          |
| <span id="d-58" class="anchor"></span>58   | 24.11 | Grę uznaje się za odbytą, jeśli w ciągu 1 dnia po niej nie wpłyną zgłoszenia. Po zgłoszeniach Organizator musi przedstawić dowód (np. potwierdzenie rezerwacji obiektu); bez dowodu Gracze dostają zwrot.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Fałszywe lub nieodbyte Gry zdarzają się bardzo rzadko, więc weryfikacja nie może obciążać każdej Gry. Odrzucone: potwierdzanie Gry kodem na miejscu, bo dokłada pracę organizacyjną, której dziś nie ma, a TeamUp ma ją zmniejszać. Odrzucone: lokalizacja GPS (RODO, łatwa do podrobienia).                                                                         | Decyzje [54](#d-54), [57](#d-57)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-59" class="anchor"></span>59   | 24.11 | Zgłoszenie (od Gracza, z powodem) dotyczy Gry albo Konta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Nieprawidłowość może pochodzić także od Gracza (np. obraźliwe imię, podszywanie się), a nie tylko od Organizatora.                                                                                                                                                                                                                                                   | Decyzja [50](#d-50)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-60" class="anchor"></span>60   | 24.11 | Zgłoszenie istnieje samodzielnie, przypięte do Gry lub Konta, a nie do sprawy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Pojedyncze zgłoszenie bez pokrycia nie musi otwierać sprawy.                                                                                                                                                                                                                                                                                                         | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-61" class="anchor"></span>61   | 24.11 | Dla jednej Gry jest najwyżej jedna sprawa (nazwa robocza: Sprawa); rozstrzyga ona wszystkie nieprawidłowości tej Gry i to, co dzieje się z pieniędzmi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Zgłoszenia z różnymi powodami (np. Gra się nie odbyła i nieprawdziwy adres) dotyczą w praktyce tej samej sytuacji.                                                                                                                                                                                                                                                   | Decyzje [57](#d-57), [58](#d-58)                                                                                                                                                                                                                                   | Ustalone; nazwa: Sprawa                                                                                             |
| <span id="d-62" class="anchor"></span>62   | 24.11 | Administrator może otworzyć sprawę bez zgłoszeń, gdy sam zauważy nieprawidłowość (np. obraźliwe teksty).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Administrator nie musi czekać na Graczy przy oczywistych naruszeniach.                                                                                                                                                                                                                                                                                               | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-63" class="anchor"></span>63   | 24.11 | Sprawa dotyczy Gry albo Konta i ma jeden, sformalizowany przebieg: Administrator uznaje zgłoszenia za słuszne i otwiera sprawę, podejmuje środki i je uzasadnia, a wynikiem zamknięcia sprawy są środki wraz z uzasadnieniem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Spójny sposób rozpatrywania wszystkich rodzajów zgłoszeń, niezależnie od tego, czego dotyczą.                                                                                                                                                                                                                                                                        | Decyzje [59](#d-59)–[62](#d-62)                                                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-64" class="anchor"></span>64   | 24.11 | Sprawa o Grę obejmuje też Konto Organizatora oraz Serię Gier, jeśli Gra do niej należy; Administrator może podjąć środki wobec Konta i Serii. Środki są proporcjonalne: przy pomyłce lub drobnym wybryku bez blokady Konta, przy złośliwie ustawionej Serii Gier – środki wobec Konta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Niezależnie od tego, co jest nie tak z Grą, nieprawdziwe informacje podał Organizator.                                                                                                                                                                                                                                                                               | Decyzje [43](#d-43), [61](#d-61)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-65" class="anchor"></span>65   | 24.11 | Zgłaszający dostaje automatycznie wiadomość e-mail, gdy Administrator rozstrzygnie sprawę dotyczącą jego zgłoszenia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Szczególnie ważne, gdy Gracz czeka na zwrot pieniędzy; Administrator nie musi pisać do każdego osobno.                                                                                                                                                                                                                                                               | –                                                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-66" class="anchor"></span>66   | 24.11 | Nowe pojęcie Wypłata: pieniądze z Wpłat Graczy przekazywane Organizatorowi po Grze; ma własne stany. Moment powstania Wypłaty do potwierdzenia (wstępnie: chwila rozpoczęcia Gry).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Konsekwencja trzymania pieniędzy Graczy do dnia po Grze (decyzja [54](#d-54)); na Wypłacie Sprawa może wstrzymać lub anulować przelew bez zmiany stanu Gry.                                                                                                                                                                                                          | Decyzje [38](#d-38), [54](#d-54), [57](#d-57)                                                                                                                                                                                                                      | Ustalone; moment powstania: decyzja [67](#d-67)                                                                     |
| <span id="d-67" class="anchor"></span>67   | 24.11 | Wypłata powstaje w chwili rozpoczęcia Gry. Rozpoczęcie Gry to granica: przed nią są tylko Wpłaty (każda przypisana do Gracza), za nią tylko Wypłata (zsumowana kwota dla Organizatora).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Do rozpoczęcia Gry kwoty się zmieniają i obsługują je statusy Wpłat; odwołana Gra nigdy nie ma Wypłaty (decyzja [41](#d-41)); Gra z płatnością poza serwisem nie ma Wypłaty.                                                                                                                                                                                         | Decyzje [41](#d-41), [54](#d-54), [66](#d-66)                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-68" class="anchor"></span>68   | 24.11 | Przy rozpoczęciu Gry system sumuje Wpłaty; Nadwyżkę ponad koszt wynajmu obiektu dzieli równo między Wpłaty, które przechodzą do zwrotu części kwoty. Wypłata to tylko kwota należna Organizatorowi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Realizuje zwrot Nadwyżki z decyzji [30](#d-30) w jednym momencie, na granicy między Wpłatami a Wypłatą. Otwarte: stan Wpłaty w trakcie częściowego zwrotu; udział Organizatora, który sam gra.                                                                                                                                                                       | Decyzje [30](#d-30), [40](#d-40), [67](#d-67)                                                                                                                                                                                                                      | Ustalone; stan Wpłaty: decyzja [69](#d-69); udział Organizatora, który gra: decyzja [152](#d-152)                   |
| <span id="d-69" class="anchor"></span>69   | 25.11 | Zwrot Wpłaty ma tylko stany „Do zwrotu” i „Zwrócona”; kwotę opisują atrybuty (kwota do zwrotu, kwota zwrócona). Status „Częściowo zwrócona” znika (zmienia decyzję [40](#d-40)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Stan mówi o etapie, atrybut o kwocie; bez dublowania informacji. Prosto obsługuje też kolejny zwrot po częściowym (np. Nadwyżka przy rozpoczęciu Gry, potem Sprawa). Do poprawienia tabela Statusów Wpłaty.                                                                                                                                                          | Decyzje [40](#d-40), [68](#d-68)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-70" class="anchor"></span>70   | 25.11 | Stany Wypłaty: Czeka na realizację (od rozpoczęcia Gry do upływu 1 dnia bez Sprawy), W trakcie realizacji (przelew do Organizatora przed potwierdzeniem przez operatora płatności), Zrealizowana, Zawieszona (otwarta Sprawa), Anulowana (Wypłata zamieniona w Wpłaty „Do zwrotu”). Z Zawieszonej: W trakcie realizacji albo Anulowana, zależnie od rozstrzygnięcia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | „Anulowana” zamiast „Zwrócona”, żeby nie mylić ze stanem Wpłaty. Nieudany przelew zostaje w stanie W trakcie realizacji do wyjaśnienia z Organizatorem (bez osobnego stanu).                                                                                                                                                                                         | Decyzje [54](#d-54), [66](#d-66), [67](#d-67)                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-71" class="anchor"></span>71   | 25.11 | Sprawę można otworzyć także po zrealizowaniu Wypłaty; Wypłata zostaje wtedy Zrealizowana, a Administrator może podjąć środki wobec Konta (np. blokadę). Regulamin: TeamUp nie odpowiada za oszustwa Organizatorów, a jedynie pomaga je rozstrzygać.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Po przelewie pieniądze są u Organizatora. Do sprawdzenia w architekturze: czy operator płatności pozwala cofnąć przelew, dopóki środki są na koncie Organizatora.                                                                                                                                                                                                    | Decyzje [58](#d-58), [64](#d-64)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-72" class="anchor"></span>72   | 25.11 | Zgłoszenie z powodem „Gra się nie odbyła”, które wpłynie, gdy Wypłata czeka na realizację, jednorazowo wydłuża oczekiwanie do 2 dni po Grze. Wypłata zostaje w stanie Czeka na realizację; jeśli w tym czasie Administrator nie otworzy Sprawy, przechodzi do W trakcie realizacji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Daje Administratorowi czas na reakcję przy zgłoszeniu z końcówki doby, bez osobnego stanu i bez blokowania Wypłaty na dłużej. Złośliwe zgłoszenia uznane za rzadkie (grozi za nie blokada Konta), więc opóźnienie dla uczciwego Organizatora jest rzadkie i krótkie.                                                                                                 | Decyzje [54](#d-54), [58](#d-58), [70](#d-70)                                                                                                                                                                                                                      | Ustalone; doprecyzowana decyzją [74](#d-74)                                                                         |
| <span id="d-73" class="anchor"></span>73   | 25.11 | Stany Zgłoszenia: Wysłane, Odrzucone (Gracz dostaje wiadomość e-mail z wyjaśnieniem), Włączone do Sprawy. Gracz może wycofać Zgłoszenie do czasu rozpatrzenia; wycofane Zgłoszenie jest usuwane.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Zamyka lukę Zgłoszenia bez Sprawy (Gracz wie, że je rozpatrzono). Wycofanie naprawia pomyłkę (w Halove nie da się cofnąć zgłoszenia); pomyłek nie trzeba przechowywać.                                                                                                                                                                                               | Decyzje [60](#d-60), [65](#d-65); test Halove (25.11); [KON-2](TeamUp-zalacznik-A.docx#kon-2)                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-74" class="anchor"></span>74   | 25.11 | Zgłoszenie do Gry z otwartą Sprawą od razu trafia do Sprawy; do Gry z zamkniętą Sprawą jest odrzucane. Wypłata czeka po 1 dniu tylko wtedy, gdy jest nierozpatrzone Zgłoszenie „Gra się nie odbyła”: do jego odrzucenia lub wycofania, najdłużej 2 dni po Grze (doprecyzowuje decyzję [72](#d-72)). Zgłoszenie z tym powodem można wysłać do 24 h po Grze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Jedna Sprawa na Grę obejmuje wszystko, więc osobne przeglądanie Zgłoszeń nie ma sensu; zamknięta Sprawa już rozwiązała problem. Wypłata nie czeka bez potrzeby.                                                                                                                                                                                                      | Decyzje [61](#d-61), [72](#d-72), [73](#d-73)                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-75" class="anchor"></span>75   | 25.11 | Po 24 h od Gry nieodbytą Grę i inne problemy można zgłosić tylko e-mailem; Administrator może wtedy sam otworzyć Sprawę (decyzja [62](#d-62)), także po zrealizowanej Wypłacie (decyzja [71](#d-71)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Nieodbyta Gra jest oczywista od razu, więc 24 h wystarcza; rzadkie późniejsze przypadki nie potrzebują osobnej ścieżki w aplikacji.                                                                                                                                                                                                                                  | Decyzje [62](#d-62), [71](#d-71), [74](#d-74)                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-76" class="anchor"></span>76   | 25.11 | Stany Sprawy: Otwarta i Zamknięta; wynik i uzasadnienie są atrybutami. Po odwołaniu Administrator może ponownie otworzyć Sprawę; po rozstrzygnięciu kwestii pieniędzy dotyczy to już tylko środków wobec Kont.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Możliwych wyników jest bardzo dużo i są rozstrzygane ręcznie, więc osobne stany na wyniki nie mają sensu (ta sama zasada co w decyzji [69](#d-69): stan to etap, atrybut to treść).                                                                                                                                                                                  | Decyzje [63](#d-63), [69](#d-69)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-77" class="anchor"></span>77   | 26.11 | Sprawa o Grę ma atrybut o stałych wartościach „rozstrzygnięcie Wypłaty” (wypłata Organizatorowi / zwrot Graczom / nie dotyczy), obok swobodnego wyniku i uzasadnienia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | System nie odczyta decyzji o pieniądzach ze swobodnego tekstu; stały atrybut pozwala automatycznie przenieść Wypłatę do właściwego stanu (decyzja [70](#d-70)).                                                                                                                                                                                                      | Decyzje [70](#d-70), [76](#d-76)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-78" class="anchor"></span>78   | 26.11 | Osoba, której dotyczy Sprawa (Organizator lub Gracz), dostaje wiadomość e-mail o otwarciu Sprawy i o jej wyniku z uzasadnieniem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Odwołanie ma sens tylko wtedy, gdy zainteresowany zna decyzję i jej uzasadnienie; tak działa też Halove (§6 regulaminu).                                                                                                                                                                                                                                             | Decyzje [65](#d-65), [76](#d-76); regulamin Halove; [KON-2](TeamUp-zalacznik-A.docx#kon-2)                                                                                                                                                                         | Ustalone                                                                                                            |
| <span id="d-79" class="anchor"></span>79   | 27.11 | Organizator nie usuwa Graczy z Listy rezerwowej; usuwa tylko z Listy Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Niepotrzebna funkcja: jeśli rezerwowy awansuje, Organizator może go usunąć z Listy Gry.                                                                                                                                                                                                                                                                              | Decyzja [23](#d-23)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-80" class="anchor"></span>80   | 27.11 | Gra na ustawienia: Organizator przy tworzeniu Gry określa potrzebne pozycje. Gdy zwolni się pozycja inna niż deklarowana przez rezerwowego, to Gracz decyduje, czy gra na wolnej pozycji, czy czeka na Liście rezerwowej na swoją; Organizator nie wykonuje tu żadnej akcji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Pozycja nie jest wymagana przy zakładaniu Konta, a o tym, gdzie zagra, najlepiej wie sam Gracz. Dotyczy historii Gracza w [E-03](#e-03-zapis-na-grę) (HU-17, HU-18).                                                                                                                                                                                                 | [O2](TeamUp-zalacznik-A.docx#o2) (gra na pozycje)                                                                                                                                                                                                                  | Wstępne; druga iteracja (decyzja [159](#d-159))                                                                     |
| <span id="d-81" class="anchor"></span>81   | 27.11 | Organizator dostaje wiadomość e-mail przed Grą, gdy skład jest niepełny (ktoś się wypisał bez zastępstwa albo brakuje do minimalnej liczby Graczy), żeby mógł wcześniej odwołać Grę albo szukać ludzi. Moment wysłania wiadomości do ustalenia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Rezygnacje w ostatniej chwili i szukanie zastępstwa to najczęstszy problem organizatorów.                                                                                                                                                                                                                                                                            | [O2](TeamUp-zalacznik-A.docx#o2), [O4](TeamUp-zalacznik-A.docx#o4); decyzja [30](#d-30)                                                                                                                                                                            | Ustalone; moment: decyzje [83](#d-83)–[85](#d-85)                                                                   |
| <span id="d-82" class="anchor"></span>82   | 27.11 | Brak ręcznego dopisywania Graczy przez Organizatora i brak odznaczania obecności na Grze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Każdy zapisuje się sam z linku lub z Katalogu Gier (praktycznie każdy gracz ma smartfon). Obecności nie trzeba odznaczać: kto nie może przyjść, wypisuje się, a nieobecność po zapłacie nie zmienia rozliczenia; historię Gier z Zapisami pokazuje widok „Moje Gry”.                                                                                                 | [O3](TeamUp-zalacznik-A.docx#o3) (rozliczenie miesięczne)                                                                                                                                                                                                          | Ustalone                                                                                                            |
| <span id="d-83" class="anchor"></span>83   | 27.11 | Wiadomość o niepełnym składzie (decyzja [81](#d-81)) przychodzi dzień przed Grą, niezależnie od Okresu zwrotu. Przy zwolnionym miejscu Organizator korzysta ze zwykłego udostępniania ([HU-05](#hu-05-udostępnij-grę)), bez osobnego skrótu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Okres zwrotu może być krótki, a dzień to rozsądny czas na znalezienie gracza w ostatniej chwili. Prosty interfejs nie potrzebuje dodatkowych podpowiedzi.                                                                                                                                                                                                            | Decyzje [34](#d-34), [81](#d-81)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-84" class="anchor"></span>84   | 27.11 | Doprecyzowanie decyzji [83](#d-83): przypomnienie dzień przed Grą przychodzi tylko wtedy, gdy Gra została utworzona co najmniej 3 dni wcześniej i na Liście Gry brakuje Graczy. W ostatnich 24 h przed Grą Organizator dostaje wiadomość e-mail o każdym wypisaniu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Przy Grach ogłaszanych na ten sam dzień lub z krótkim wyprzedzeniem przypomnienie nie ma sensu ([OB1](TeamUp-zalacznik-A.docx#ob1): „brakuje kilku osób na dziś”). Wypisanie w ostatniej chwili Organizator musi znać od razu ([O2](TeamUp-zalacznik-A.docx#o2), [O4](TeamUp-zalacznik-A.docx#o4)). Przy testach sprawdzić, czy wiadomości nie są nadmiernym spamem. | [OB1](TeamUp-zalacznik-A.docx#ob1), [O2](TeamUp-zalacznik-A.docx#o2), [O4](TeamUp-zalacznik-A.docx#o4); decyzje [81](#d-81), [83](#d-83)                                                                                                                           | Ustalone                                                                                                            |
| <span id="d-85" class="anchor"></span>85   | 27.11 | Wiadomość o wypisaniu w ostatnich 24 h przed Grą (decyzja [84](#d-84)) przychodzi tylko wtedy, gdy nikt nie zajął zwolnionego miejsca.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Gdy rezerwowy od razu awansuje, skład jest pełny i Organizator nie musi nic robić; mail byłby spamem.                                                                                                                                                                                                                                                                | Decyzja [84](#d-84)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-86" class="anchor"></span>86   | 27.11 | Epika „Kompletowanie graczy” (dawna [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu)) zostaje rozwiązana. Jej historie (usunięcie Gracza z Listy Gry, wiadomości o niepełnym składzie) trafiają do [E-01](#e-01-tworzenie-i-prowadzenie-gry), która zmienia nazwę na „Tworzenie i prowadzenie Gry”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Po przeglądzie działań Organizatora wokół składu zostały tylko dwie historie (decyzje [79](#d-79)–[85](#d-85)); to za mało na osobną epikę, a obie dotyczą prowadzenia jednej Gry.                                                                                                                                                                                   | Decyzje [79](#d-79)–[85](#d-85)                                                                                                                                                                                                                                    | Ustalone; numeracja epik: decyzja [147](#d-147)                                                                     |
| <span id="d-87" class="anchor"></span>87   | 27.11 | Usunięty Gracz nie może ponownie zapisać się na tę samą Grę, ale może zapisywać się na kolejne Gry z tej samej Serii.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Gracz, który raz zachował się źle, a potem poprawi zachowanie, zdarzy się prawdopodobnie częściej niż złośliwy Gracz wracający co tydzień. Na tym etapie trudno przewidzieć, która reguła bardziej obciąży użytkowników; rozszerzenie blokady na Serię to niewielka zmiana, jeśli pojawią się problemy.                                                              | [HU-06](#hu-06-usuń-gracza-z-listy-gry)                                                                                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-88" class="anchor"></span>88   | 27.11 | Organizator może usunąć Gracza z Listy Gry tylko do rozpoczęcia Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Przy rozpoczęciu Gry Wpłaty zamieniają się w Wypłatę (decyzja [67](#d-67)), więc później nie ma już Wpłaty do zwrotu. Tak samo działa odwołanie Gry (decyzja [41](#d-41)).                                                                                                                                                                                           | [HU-06](#hu-06-usuń-gracza-z-listy-gry), decyzje [41](#d-41) i [67](#d-67)                                                                                                                                                                                         | Ustalone                                                                                                            |
| <span id="d-89" class="anchor"></span>89   | 27.11 | Gracz w stanie „Wypisany” może ponownie zapisać się na tę samą Grę.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Wypisanie to decyzja samego Gracza, a blokada w decyzji [87](#d-87) wynika z decyzji Organizatora. Do doprecyzowania: co dzieje się z Zapisem i Wpłatą przy powrocie.                                                                                                                                                                                                | Stany Zapisu, [HU-15](#hu-15-zapisz-się-na-listę-gry), [HU-19](#hu-19-wypisz-się-z-listy-gry), [HU-20](#hu-20-wypisz-się-z-listy-rezerwowej)                                                                                                                       | Ustalone; szczegóły powrotu do ustalenia przed implementacją płatności online; zmieniona decyzją [168](#d-168) |
| <span id="d-90" class="anchor"></span>90   | 28.11 | Wiadomość o zwolnionym miejscu w ostatnich 24 godzinach nie przychodzi, gdy miejsce zwolniło usunięcie Gracza przez Organizatora ([HU-06](#hu-06-usuń-gracza-z-listy-gry)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Organizator sam usunął Gracza, więc wie o wolnym miejscu.                                                                                                                                                                                                                                                                                                            | [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą), decyzja [84](#d-84)                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-91" class="anchor"></span>91   | 28.11 | Warunek 3 dni z decyzji [84](#d-84) liczy się od utworzenia Gry, także dla Gier z Serii Gier, a nie od włączenia Serii.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Każda Gra z Serii jest osobną Grą z własnym terminem i Zapisami.                                                                                                                                                                                                                                                                                                     | [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą), [HU-03](#hu-03-włącz-serię-gier)                                                                                                                                                                       | Ustalone                                                                                                            |
| <span id="d-92" class="anchor"></span>92   | 28.11 | Niepełny skład to wolne miejsca na Liście Gry, których nie zajął żaden Gracz z Listy rezerwowej. Lista rezerwowa nie musi być pusta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | W Grze na ustawienia (decyzja [80](#d-80)) rezerwowy może czekać na inną pozycję, więc skład bywa niepełny mimo niepustej Listy rezerwowej.                                                                                                                                                                                                                          | [HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą), decyzje [80](#d-80) i [85](#d-85)                                                                                                                                                                      | Wstępne (zależy od decyzji [80](#d-80); druga iteracja)                                                             |
| <span id="d-93" class="anchor"></span>93   | 28.11 | Wpłata istnieje także w Grze z płatnością poza serwisem; gotówka to sposób płatności w tym trybie, bez osobnego pojęcia. Organizator przy tworzeniu Gry decyduje, czy dopuszcza gotówkę na miejscu; Gracz przy zapisie wybiera BLIK albo gotówkę (jeśli jest dopuszczona). Numer do BLIK-a widzą tylko zapisani Gracze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Lepiej mieć w bazie zapisane, kto płaci gotówką, bo Organizator widzi, od kogo zbiera pieniądze na miejscu; osobne pojęcie tylko dla gotówki nie ma sensu. Numer tylko dla zapisanych, jak w Halove.                                                                                                                                                                 | Halove; decyzje [9](#d-9), [24](#d-24); [KON-2](TeamUp-zalacznik-A.docx#kon-2)                                                                                                                                                                                     | Ustalone; zmienia notatkę przy [HU-19](#hu-19-wypisz-się-z-listy-gry)                                               |
| <span id="d-94" class="anchor"></span>94   | 28.11 | Statusy Wpłaty poza serwisem: gotówka ma jeden status – rozliczenie na miejscu, bez potwierdzeń. Przy BLIK-u Gracz zaznacza „Wysłałem” i Wpłata czeka na potwierdzenie; Organizator potwierdza jej otrzymanie albo oznacza ją jako „Niepotwierdzona”, gdy pieniądze nie doszły. Po „Niepotwierdzona” Gracz może ponownie zaznaczyć „Wysłałem”. Po odwołaniu Gry albo wypisaniu w Okresie zwrotu potwierdzona Wpłata przechodzi do statusu „Do zwrotu”, który jest tu statusem końcowym: informuje Organizatora, komu ma oddać pieniądze poza serwisem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Gotówkę Gracz i Organizator rozliczają między sobą na miejscu. Potwierdzenie BLIK-a daje obu stronom pewność, że przelew doszedł. Na zwrot poza serwisem TeamUp nie ma wpływu.                                                                                                                                                                                       | Halove („Zapłaciłem”); decyzja [24](#d-24); [KON-2](TeamUp-zalacznik-A.docx#kon-2)                                                                                                                                                                                 | Ustalone; nazwy statusów: decyzja [103](#d-103)                                                                     |
| <span id="d-95" class="anchor"></span>95   | 28.11 | Termin wpłaty jest tylko informacją dla Graczy, do kiedy wysłać BLIK-a, żeby Organizator zdążył potwierdzić Wpłatę; jego upływ niczego nie uruchamia. O usunięciu Gracza, który nie zapłacił, decyduje Organizator w dowolnej chwili do rozpoczęcia Gry ([HU-06](#hu-06-usuń-gracza-z-listy-gry)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Usunięcie niepłacącego Gracza ma sens zwykle wtedy, gdy ktoś czeka na Liście rezerwowej; tuż przed Grą bez rezerwy niczego nie zmienia albo pogarsza sytuację. Doprecyzowuje decyzję [24](#d-24).                                                                                                                                                                    | Decyzje [24](#d-24), [32](#d-32), [88](#d-88)                                                                                                                                                                                                                      | Zastąpiona decyzją [151](#d-151)                                                                                    |
| 96                                         | 28.11 | Nie ma zwrotu Wpłaty z decyzji Organizatora po Okresie zwrotu (np. przy kontuzji Gracza); jeśli Organizator chce oddać pieniądze, robi to poza serwisem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Organizator i tak dowiaduje się o takiej sytuacji poza serwisem i tą samą drogą może oddać pieniądze.                                                                                                                                                                                                                                                                | [O2](TeamUp-zalacznik-A.docx#o2) (ocena każdego przypadku)                                                                                                                                                                                                         | Ustalone                                                                                                            |
| <span id="d-97" class="anchor"></span>97   | 28.11 | Historie Administratora (Zgłoszenia, Sprawy, wiadomości o ich wyniku) należą do [E-06](#e-06-granie-z-wiarygodnymi-ludźmi) „Granie z wiarygodnymi ludźmi”. Jeśli epika będzie miała zbyt wiele historii, zostanie podzielona.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Zgłoszenia i Sprawy służą temu, żeby Gry i Konta były wiarygodne.                                                                                                                                                                                                                                                                                                    | Decyzje [50](#d-50)–[78](#d-78)                                                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-98" class="anchor"></span>98   | 28.11 | O zwrocie Nadwyżki (decyzja [68](#d-68)) dowiaduje się tylko Gracz; Organizator widzi tylko kwotę swojej Wypłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Organizator dostaje swoją część i Nadwyżka go nie dotyczy.                                                                                                                                                                                                                                                                                                           | Decyzje [30](#d-30), [68](#d-68)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-99" class="anchor"></span>99   | 28.11 | Organizator dowiaduje się, gdy przelew Wypłaty się nie udał (Wypłata zostaje w stanie „W trakcie realizacji”, decyzja [70](#d-70)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bez tej informacji Organizator nie wie, że pieniądze nie dotarły.                                                                                                                                                                                                                                                                                                    | Decyzja [70](#d-70)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-100" class="anchor"></span>100 | 29.11 | Wybór sposobu płatności (BLIK albo gotówka) przy zapisie to nowy warunek odbioru [HU-15](#hu-15-zapisz-się-na-listę-gry), a nie osobna historia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | To jeden krok zapisu, a nie osobny cel Gracza.                                                                                                                                                                                                                                                                                                                       | Decyzja [93](#d-93)                                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-101" class="anchor"></span>101 | 29.11 | Rozliczenie miesięczne dotyczy Serii Gier; historia „Włącz Rozliczenie miesięczne” ma priorytet niski.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Rozliczenie raz w miesiącu ma sens tylko przy powtarzających się Grach, a dla jednej Gry nie ma sensu.                                                                                                                                                                                                                                                               | Funkcje z karty projektu; [O3](TeamUp-zalacznik-A.docx#o3) (rozliczenie raz w miesiącu)                                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-102" class="anchor"></span>102 | 29.11 | Prowizję operatora płatności, która nie wraca przy zwrocie, ponosi Gracz, z wyjątkiem usunięcia Gracza i odwołania Gry: wtedy ponosi ją Organizator.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Usunięcie i odwołanie to decyzje Organizatora, więc i jego koszt (jak w decyzji [23](#d-23)). Sposób pobrania prowizji od Organizatora do ustalenia.                                                                                                                                                                                                                 | Decyzja [23](#d-23); Stripe (prowizja nie wraca przy zwrocie)                                                                                                                                                                                                      | Ustalone; sposób pobrania otwarty                                                                                   |
| <span id="d-103" class="anchor"></span>103 | 29.11 | Statusy Wpłaty poza serwisem: „Do zapłaty” (początkowy), „Czeka na potwierdzenie” (Gracz zaznaczył „Wysłałem”), „Potwierdzona”, „Niepotwierdzona” (Organizator nie otrzymał pieniędzy; Gracz może ponownie zaznaczyć „Wysłałem”), „Do zwrotu” (końcowy). Sposób płatności (BLIK, gotówka) jest atrybutem Wpłaty. Gracz może zmienić sposób płatności tylko w statusie „Do zapłaty”: do Terminu wpłaty, a gdy go nie ma – do rozpoczęcia Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Stan to etap, a sposób płatności to treść (jak w decyzjach [69](#d-69) i [76](#d-76)), więc kolejny sposób płatności nie doda statusów. Bez Terminu wpłaty Organizatorowi nie robi różnicy, czy dostanie gotówkę, czy BLIK-a na miejscu. Po „Wysłałem” zmiana sprawiłaby, że zapłacona Wpłata wyglądałaby na niezapłaconą.                                           | Decyzje [32](#d-32), [93](#d-93), [94](#d-94)                                                                                                                                                                                                                      | Ustalone; status gotówki: decyzja [110](#d-110); zmiana sposobu płatności do rozpoczęcia Gry: decyzja [151](#d-151); sposób płatności przy Zapisie: decyzja [173](#d-173) |
| <span id="d-104" class="anchor"></span>104 | 29.11 | Prowizja, którą ponosi Organizator (decyzja [102](#d-102)), jest potrącana z jego Wypłaty: przy usunięciu Gracza z Wypłaty tej samej Gry, a przy odwołaniu Gry, która nie ma Wypłaty, zapisuje się jako zaległość na Koncie Organizatora i jest potrącana z jego następnej Wypłaty. Organizator widzi potrącenie (warunek [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Organizator nie robi osobnego przelewu, a TeamUp nie bierze na siebie kosztu, którego nie da się oszacować. Ryzyko zostaje tylko przy Organizatorach, którzy odwołają Grę i już nie wrócą.                                                                                                                                                                           | Decyzje [67](#d-67), [102](#d-102)                                                                                                                                                                                                                                 | Ustalone; przedawnienie zaległości: decyzja [153](#d-153); atrybut Organizatora (decyzja [144](#d-144))             |
| <span id="d-105" class="anchor"></span>105 | 29.11 | Lista rezerwowa zostaje na obecnych zasadach (Wpłata przy wpisie, automatyczny awans, prowizję przy zwrocie ponosi Gracz). Obok niej powstaje opcja „Powiadom mnie”: niezobowiązująca wiadomość e-mail o wolnym miejscu, po której Gracz sam decyduje, czy się zapisać. Lista rezerwowa ma pierwszeństwo przed „Powiadom mnie”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Kto chce mieć pewność miejsca, wybiera Listę rezerwową i akceptuje jej koszt; kto nie chce zobowiązań, wybiera „Powiadom mnie”. Pierwszeństwo zachęca do zapisu na Listę rezerwową, a Organizator zachowuje automatyczne zapełnianie miejsc. Związane z tym, że każdy zwrot z rezerwy kosztuje Gracza prowizję.                                                      | Decyzje [13](#d-13), [19](#d-19), [102](#d-102); piłkanahali (niezobowiązująca lista rezerwowa); [KON-1](TeamUp-zalacznik-A.docx#kon-1)                                                                                                                            | Ustalone; szczegóły w nowej historii [E-03](#e-03-zapis-na-grę)                                                     |
| <span id="d-106" class="anchor"></span>106 | 29.11 | „Powiadom mnie” (szczegóły decyzji [105](#d-105)): dostępne tylko dla Gracza z Kontem i nie jest Zapisem, tylko osobnym pojęciem (nazwa do ustalenia). Wiadomość przychodzi tylko wtedy, gdy zwolnionego miejsca nie zajął nikt z Listy rezerwowej; dostają ją wszyscy, a miejsce zajmuje ten, kto pierwszy się zapisze. Działa do rozpoczęcia Gry albo do dołączenia Gracza do Gry. Przed zapisem na Listę rezerwową Gracz widzi, że zwrot bez awansu jest pomniejszony o prowizję, i może wybrać „Powiadom mnie”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bez zobowiązań, ale i bez pierwszeństwa, co zachęca do Listy rezerwowej. Konto daje potwierdzony adres e-mail, więc nikt nie zapisze na powiadomienia cudzego adresu. Gracz wybierający Listę rezerwową musi znać jej koszt.                                                                                                                                         | Decyzje [20](#d-20), [102](#d-102), [105](#d-105)                                                                                                                                                                                                                  | Ustalone; nazwa: decyzja [107](#d-107)                                                                              |
| <span id="d-107" class="anchor"></span>107 | 29.11 | Pojęcie z decyzji [106](#d-106) nazywa się „Prośba o powiadomienie”. Wygasa także wtedy, gdy Gracz zapisze się na Listę rezerwową.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Nazwa mówi, że Gracz o coś prosi, i nie myli się z Zapisem ani ze Zgłoszeniem. Rezerwowy i tak zajmie miejsce automatycznie, więc wiadomości byłyby zbędne.                                                                                                                                                                                                          | Decyzje [105](#d-105), [106](#d-106)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-108" class="anchor"></span>108 | 29.11 | Przed odwołaniem Gry z płatnością poza serwisem Organizator rozstrzyga każdą Wpłatę „Czeka na potwierdzenie”: potwierdza ją (wtedy przechodzi do „Do zwrotu”) albo oznacza jako „Niepotwierdzona”. Dzieje się to w trakcie odwołania ([HU-04](#hu-04-odwołaj-grę)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Bez rozstrzygnięcia nie wiadomo, czy pieniądze doszły, więc nie wiadomo, komu je oddać. Osobny status dla takich Wpłat komplikowałby model.                                                                                                                                                                                                                          | Decyzje [94](#d-94), [103](#d-103)                                                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-109" class="anchor"></span>109 | 29.11 | Usunięty Gracz z potwierdzoną Wpłatą w Grze z płatnością poza serwisem ma status „Do zwrotu”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Usunięcie to decyzja Organizatora, tak jak przy płatności online (decyzja [23](#d-23)).                                                                                                                                                                                                                                                                              | Decyzje [23](#d-23), [94](#d-94)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-110" class="anchor"></span>110 | 29.11 | Wpłata gotówką ma status „Do zapłaty” aż do końca Gry; sposób płatności „gotówka” mówi, że Gracz rozliczy się na miejscu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bez dodatkowego statusu; stan to etap, a sposób płatności to treść (decyzja [103](#d-103)).                                                                                                                                                                                                                                                                          | Decyzja [103](#d-103)                                                                                                                                                                                                                                              | Ustalone                                                                                                            |
| 111                                        | 29.11 | Przed rozpoczęciem Gry z płatnością online Organizator widzi sumę dotychczasowych Wpłat w stosunku do kosztu wynajmu obiektu (np. 50 / 120 zł), planowany termin zlecenia Wypłaty i informację, że Zgłoszenie może go wydłużyć; od rozpoczęcia Gry także stan Wypłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Wypłata powstaje dopiero przy rozpoczęciu Gry (decyzja [67](#d-67)), a Organizator chce wcześniej wiedzieć, ile zbiera.                                                                                                                                                                                                                                              | Decyzja [67](#d-67); [HU-09](#hu-09-dowiedz-się-kiedy-i-jak-dużą-wypłatę-otrzymasz)                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-112" class="anchor"></span>112 | 29.11 | Czas do zlecenia Wypłaty (24 h, najpóźniej 48 h) i czas na Zgłoszenie „Gra się nie odbyła” (24 h) liczy się od rozpoczęcia Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Gra ma tylko termin rozpoczęcia; jedno jasne odniesienie dla wszystkich terminów.                                                                                                                                                                                                                                                                                    | Decyzje [54](#d-54), [72](#d-72), [74](#d-74)                                                                                                                                                                                                                      | Ustalone; od decyzji [155](#d-155) Gra ma też godzinę zakończenia, a te terminy nadal liczy się od rozpoczęcia      |
| <span id="d-113" class="anchor"></span>113 | 29.11 | Organizator może wybrać płatność online dopiero po zakończeniu weryfikacji Rachunku do Wypłat u operatora płatności. W trakcie weryfikacji widzi o tym informację przy opcji płatności online.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Operator płatności musi sprawdzić tożsamość Organizatora, zanim przyjmie dla niego pieniądze.                                                                                                                                                                                                                                                                        | [HU-10](#hu-10-podłącz-rachunek-do-wypłat)                                                                                                                                                                                                                         | Ustalone; nieudana weryfikacja: decyzja [154](#d-154)                                                               |
| <span id="d-114" class="anchor"></span>114 | 29.11 | Organizator nie może odłączyć ani zmienić Rachunku do Wypłat, gdy ma Wypłatę w stanie „Czeka na realizację”, „Zawieszona” albo „W trakcie realizacji”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Przelew w toku musi trafić na konto, na które został zlecony.                                                                                                                                                                                                                                                                                                        | Decyzja [70](#d-70); [HU-10](#hu-10-podłącz-rachunek-do-wypłat)                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-115" class="anchor"></span>115 | 29.11 | Organizator nie dostaje wiadomości, gdy Gracz zaznaczy „Wysłałem”; sprawdza statusy w aplikacji. Gracz dostaje wiadomość e-mail, gdy jego Wpłata zostanie oznaczona jako „Niepotwierdzona”; potwierdzenie widzi w aplikacji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Organizator dostawałby wiadomości od wielu Graczy naraz, co byłoby spamem; Gracz dostaje wiadomości tylko o swojej Grze, a przy niepotwierdzonym przelewie musi zareagować.                                                                                                                                                                                          | [HU-11](#hu-11-potwierdź-wpłatę)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-116" class="anchor"></span>116 | 29.11 | Organizator może potwierdzić Wpłatę zawsze: także ze statusu „Do zapłaty” i „Niepotwierdzona”, u wypisanego Gracza (w Okresie zwrotu Wpłata przechodzi wtedy do „Do zwrotu”) i po rozpoczęciu Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Gracze często płacą, ale nie zaznaczają „Wysłałem”; BLIK bywa wysyłany dopiero na miejscu.                                                                                                                                                                                                                                                                           | Decyzje [94](#d-94), [103](#d-103)                                                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-117" class="anchor"></span>117 | 29.11 | Potwierdzenie i oznaczenie jako niepotwierdzonej można cofnąć; potwierdzenie wymaga świadomego gestu (np. suwaka jak przy wyłączaniu budzika), a nie pojedynczego kliknięcia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Ogranicza przypadkowe potwierdzenia i pozwala naprawić pomyłkę.                                                                                                                                                                                                                                                                                                      | [HU-11](#hu-11-potwierdź-wpłatę)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-118" class="anchor"></span>118 | 29.11 | Organizator nie potwierdza Wpłat gotówką; potwierdzanie ([HU-11](#hu-11-potwierdź-wpłatę)) dotyczy tylko BLIK-a.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Gotówką płaci niewielu Graczy, a po odebraniu pieniędzy do ręki mało kto chce jeszcze coś klikać w aplikacji.                                                                                                                                                                                                                                                        | Decyzje [110](#d-110), [116](#d-116)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-119" class="anchor"></span>119 | 30.11 | Organizator podaje dane do przelewu (np. numer do BLIK-a) przy tworzeniu Gry z płatnością poza serwisem; Gracz z Listy Gry widzi je razem z kwotą i Terminem wpłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Dane mogą się różnić między Grami, a Organizator podaje je tam, gdzie i tak ustala zasady płatności.                                                                                                                                                                                                                                                                 | [HU-12](#hu-12-oznacz-wpłatę-jako-wysłaną); decyzja [93](#d-93)                                                                                                                                                                                                    | Ustalone; bez Terminu wpłaty (decyzja [151](#d-151))                                                                |
| <span id="d-120" class="anchor"></span>120 | 30.11 | Przy płatności poza serwisem Gracz z Listy rezerwowej nie płaci; dane do przelewu widzi dopiero po dołączeniu do Listy Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Prostsze niż przy płatności online: rezerwowi bez awansu nie potrzebują zwrotów poza serwisem.                                                                                                                                                                                                                                                                       | Decyzje [13](#d-13), [93](#d-93)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-121" class="anchor"></span>121 | 30.11 | Gracz może cofnąć zaznaczenie „Wysłałem”, dopóki Organizator nie potwierdzi ani nie odrzuci Wpłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Naprawia pomyłkę Gracza; Organizator nie dostaje wiadomości o „Wysłałem” (decyzja [115](#d-115)), więc cofnięcie nie tworzy spamu.                                                                                                                                                                                                                                   | Decyzje [115](#d-115), [117](#d-117)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-122" class="anchor"></span>122 | 30.11 | Przy płatności online Gracz płaci Składkę powiększoną o Prowizję operatora płatności i widzi obie kwoty osobno, z informacją, że prowizja należy do operatora płatności, a nie do TeamUp.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Wypłata musi pokryć koszt wynajmu obiektu, a TeamUp nie pobiera własnej prowizji (decyzja [30](#d-30)); Gracz musi wiedzieć, za co płaci. Przy zwrocie z prowizją po stronie Gracza (decyzja [102](#d-102)) Gracz odzyskuje Składkę, ale nie Prowizję operatora płatności.                                                                                           | Decyzje [30](#d-30), [102](#d-102)                                                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-123" class="anchor"></span>123 | 30.11 | Przy płatności poza serwisem aplikacja od rozpoczęcia Gry pokazuje ostateczną Cenę po rozliczeniu Nadwyżki. Graczom, którzy zapłacili BLIK-iem przed Grą, Organizator oddaje Nadwyżkę poza serwisem; nie ma do tego osobnego statusu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Przy płatności poza serwisem BLIK wysyła się zwykle dopiero na miejscu, bo nikt nie chce płacić z góry za Grę, która może się nie odbyć. Płacący na miejscu płacą od razu ostateczną Cenę, a przedpłata przed Grą jest rzadka.                                                                                                                                       | Decyzje [30](#d-30), [68](#d-68)                                                                                                                                                                                                                                   | Ustalone; zmieniona decyzją [178](#d-178); zastąpiona decyzją [179](#d-179)                                         |
| <span id="d-124" class="anchor"></span>124 | 1.12  | Prośba o powiadomienie to jedna historia ([HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu)), rozszerzająca [HU-15](#hu-15-zapisz-się-na-listę-gry) z warunkiem {brak wolnych miejsc}, z priorytetem średnim. Gracz może sam ją wyłączyć; wygasa też przy odwołaniu Gry. Gracz bez Konta widzi, że musi je założyć, aby dostawać powiadomienia. Gracz, który nie zdążył zająć miejsca, zachowuje aktywną Prośbę.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Funkcja jest mała, więc nie potrzebuje osobnej historii o powiadomieniu. Największy sens ma przy Grach z płatnością online, które też mają priorytet średni.                                                                                                                                                                                                         | Decyzje [105](#d-105)–[107](#d-107)                                                                                                                                                                                                                                | Ustalone                                                                                                            |
| <span id="d-125" class="anchor"></span>125 | 1.12  | Imiona widzi tylko Gracz z tej samej listy: Gracz z Listy Gry widzi imiona Graczy z Listy Gry, a Gracz z Listy rezerwowej – tylko imiona z Listy rezerwowej, aż do awansu. Organizator widzi obie listy. Gracz niezapisany na Grę, Gracz w trakcie zapisu oraz Gracz wypisany albo usunięty widzą tylko liczby.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Minimalizacja danych (RODO). Dziś na Facebooku widać tylko tych, którzy zapisali się komentarzem, a nie stałą grupę. Tak samo działa Halove.                                                                                                                                                                                                                         | Halove; [OB1](TeamUp-zalacznik-A.docx#ob1); decyzja [14](#d-14); [KON-2](TeamUp-zalacznik-A.docx#kon-2)                                                                                                                                                            | Ustalone                                                                                                            |
| <span id="d-126" class="anchor"></span>126 | 1.12  | Strona Gry przed zapisem pokazuje też, kto ją organizuje, ile osób już się zapisało i minimalną liczbę Graczy, jeśli jest ustawiona.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Gracz decyduje o zapisie, wiedząc, czyja to Gra i czy jest szansa na pełny skład.                                                                                                                                                                                                                                                                                    | [E-04](#e-04-informacje-o-grze-i-historia-gier); [HU-05](#hu-05-udostępnij-grę)                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-127" class="anchor"></span>127 | 1.12  | Widok „Moje Gry” ma sekcję Gracza ([HU-27](#hu-27-przeglądaj-swoje-gry)) i sekcję Organizatora ([HU-28](#hu-28-przeglądaj-gry-które-organizujesz)). Sekcja Organizatora ma dwa widoki: Gry (nadchodzące, a pod nimi historia wszystkich Gier, także z Serii, od najnowszej do najstarszej) oraz Serie Gier (ustawienia, Gry z Serii, wyłączenie Serii).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Organizator wygodnie przegląda wszystkie Gry w jednym miejscu, a Serie zarządza osobno; Gry, w których gra, nie mieszają się z tymi, które prowadzi.                                                                                                                                                                                                                 | Decyzje [46](#d-46), [82](#d-82)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-128" class="anchor"></span>128 | 1.12  | Ustawień Serii Gier (częstotliwość, wyprzedzenie, dzień zakończenia) nie można zmienić po jej włączeniu; Organizator wyłącza Serię i włącza nową.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Zmiana częstotliwości w trakcie Serii (np. z co miesiąc na co tydzień albo zmiana dni tygodnia) rodzi pytanie, od kiedy liczyć kolejne Gry. Wyłączenie i nowa Seria dają ten sam efekt bez tej złożoności.                                                                                                                                                           | Decyzje [43](#d-43)–[45](#d-45); [HU-03](#hu-03-włącz-serię-gier), [HU-28](#hu-28-przeglądaj-gry-które-organizujesz)                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-129" class="anchor"></span>129 | 1.12  | Środki Administratora w Sprawie, dobierane do przypadku: wiadomość z ostrzeżeniem, usunięcie albo zmiana treści, odwołanie Gry ze zwrotami, wyłączenie Serii, anulowanie Wypłaty, blokada tworzenia Gier, czasowa albo trwała blokada Konta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Nadużycia są różne (obraźliwe dane, trollowanie, nieprawdziwe albo nieodbyte Gry, złośliwe Zgłoszenia), a środki mają być proporcjonalne (decyzja [64](#d-64)).                                                                                                                                                                                                      | Decyzje [57](#d-57), [63](#d-63), [64](#d-64), [77](#d-77)                                                                                                                                                                                                         | Ustalone                                                                                                            |
| <span id="d-130" class="anchor"></span>130 | 1.12  | Blokada tworzenia Gier nie odwołuje automatycznie istniejących Gier Organizatora. Administrator decyduje, które z nich odwołać (ze zwrotami dla Graczy), a które zostawić.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Przy nieprawdziwych Grach trzeba je odwołać, ale gdy problem nie dotyczy prowadzenia Gier, zaplanowane Gry mogą się odbyć i Gracze nie tracą.                                                                                                                                                                                                                        | Decyzja [129](#d-129)                                                                                                                                                                                                                                              | Ustalone                                                                                                            |
| <span id="d-131" class="anchor"></span>131 | 1.12  | Blokada Konta Gracza nie usuwa go automatycznie z Gier, na które jest zapisany; Administrator decyduje, z których Gier go usunąć.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Usunięcie tuż przed Grą może zaszkodzić Organizatorowi (puste miejsce); każdy przypadek jest inny.                                                                                                                                                                                                                                                                   | Decyzja [129](#d-129)                                                                                                                                                                                                                                              | Ustalone; Wpłata: decyzja [134](#d-134)                                                                             |
| <span id="d-132" class="anchor"></span>132 | 1.12  | Grę może zgłosić każdy, kto ma Konto, także Gracz niezapisany na Grę.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Obraźliwe albo nieprawdziwe dane Gry widzi każdy z linkiem; Konto jest potrzebne, żeby zgłaszający dostał informację o wyniku.                                                                                                                                                                                                                                       | Decyzje [59](#d-59), [65](#d-65)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-133" class="anchor"></span>133 | 1.12  | TeamUp nie weryfikuje kosztów wynajmu obiektu. Gracz może zgłosić Grę z powodem „zawyżona Cena”, a Administrator reaguje, gdy ma podstawy (np. kilka Zgłoszeń albo dowód), środkami z decyzji [129](#d-129). Regulamin zastrzega, że TeamUp nie odpowiada za koszty podane przez Organizatora, a pomaga wyłapywać nieuczciwych Organizatorów wyłącznie z dobrej woli.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | TeamUp nie ma jak sprawdzić każdej Gry; może jedynie pomagać odsiewać nieuczciwych Organizatorów, bez przejmowania odpowiedzialności.                                                                                                                                                                                                                                | Decyzje [71](#d-71), [129](#d-129)                                                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-134" class="anchor"></span>134 | 1.12  | Gdy Administrator usunie Gracza z Gry w ramach Sprawy, Wpłata zostaje u Organizatora jak przy wypisaniu po Okresie zwrotu: wraca do Gracza tylko wtedy, gdy zwolnione miejsce zajmie ktoś inny (decyzja [36](#d-36)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Zawinił Gracz, więc Organizator nie powinien na tym tracić. Różni się od usunięcia przez Organizatora (decyzja [23](#d-23)), które jest jego decyzją i jego kosztem.                                                                                                                                                                                                 | Decyzje [23](#d-23), [36](#d-36), [131](#d-131)                                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-135" class="anchor"></span>135 | 1.12  | Odwołanie od rozstrzygnięcia Sprawy oraz dowody i wyjaśnienia dla Administratora przesyła się e-mailem; aplikacja nie ma do tego osobnej funkcji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Odwołania będą rzadkie; osobny interfejs nie jest wart pracy.                                                                                                                                                                                                                                                                                                        | Decyzje [75](#d-75), [76](#d-76)                                                                                                                                                                                                                                   | Ustalone                                                                                                            |
| <span id="d-136" class="anchor"></span>136 | 1.12  | Organizator wybiera, czy Gra jest publiczna, czy prywatna. Gra publiczna trafia do Katalogu Gier ([E-05](#e-05-znajdowanie-gier)); prywatną widzą tylko Organizator, osoby z linkiem i zapisani Gracze.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Chroni pierwszeństwo stałej ekipy, które wynika z tego, komu i kiedy Organizator wysyła link (decyzja [1](#d-1)). Proste do zrozumienia i wdrożenia.                                                                                                                                                                                                                 | Decyzja [1](#d-1); [O3](TeamUp-zalacznik-A.docx#o3)                                                                                                                                                                                                                | Ustalone; zmiana widoczności: decyzja [140](#d-140)                                                                 |
| <span id="d-137" class="anchor"></span>137 | 1.12  | Katalog Gier ma filtry: termin, miasto, Obiekt sportowy, poziom, Rodzaj składu, Cena i wolne miejsca. Bez podziału na dzielnice.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Dzielnica wymagałaby dokładniejszego adresu, a miasto i Obiekt sportowy wystarczą do wyboru Gry.                                                                                                                                                                                                                                                                     | [E-05](#e-05-znajdowanie-gier)                                                                                                                                                                                                                                     | Ustalone                                                                                                            |
| <span id="d-138" class="anchor"></span>138 | 1.12  | Lista i mapa Gier to jedna historia w [E-05](#e-05-znajdowanie-gier). Na liście widać Gry publiczne nadchodzące, także pełne (można je odfiltrować); Gier rozpoczętych i odwołanych nie widać.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Do pełnej Gry można dołączyć przez Listę rezerwową albo Prośbę o powiadomienie; rozpoczęta i odwołana Gra nie daje już możliwości zapisu.                                                                                                                                                                                                                            | Decyzje [105](#d-105), [136](#d-136)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| 139                                        | 1.12  | Wiadomości o nowych Grach (np. w wybranym terminie albo na wybranym Obiekcie sportowym) nie wchodzą do obecnego zakresu; zostaną rozważone w kolejnych wersjach.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Ograniczenie zakresu przed oddaniem dokumentacji.                                                                                                                                                                                                                                                                                                                    | [E-05](#e-05-znajdowanie-gier)                                                                                                                                                                                                                                     | Ustalone                                                                                                            |
| <span id="d-140" class="anchor"></span>140 | 1.12  | Organizator może zmienić Grę z prywatnej na publiczną do jej rozpoczęcia; zmiana w drugą stronę nie jest możliwa. Kolejne Gry z Serii dziedziczą widoczność. Domyślnie nowa Gra jest publiczna.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Tak działa dziś [O3](TeamUp-zalacznik-A.docx#o3): najpierw link dla ekipy, potem publicznie. Zmiana z publicznej na prywatną niepotrzebnie komplikuje (Gracze z listy już ją widzieli). Domyślnie publiczna, żeby budować bazę Gier na platformie; Organizator, który chce dać pierwszeństwo ekipie, wybiera prywatną.                                               | Decyzje [1](#d-1), [136](#d-136); [O3](TeamUp-zalacznik-A.docx#o3)                                                                                                                                                                                                 | Ustalone                                                                                                            |
| <span id="d-141" class="anchor"></span>141 | 1.12  | Obiekt sportowy jest osobnym pojęciem słownika (adres, nazwa, miasto, położenie na mapie). Organizator wybiera go z bazy obiektów sportowych albo podaje własny adres.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Lista i mapa filtrują po Obiekcie sportowym, a kilka Gier na jednym Obiekcie sportowym jest pod jednym punktem ([HU-29](#hu-29-znajdź-grę)); baza obiektów skraca tworzenie Gry. To ten sam przypadek co katalog Zabiegów we wzorze promotora.                                                                                                                       | [HU-01](#hu-01-dodaj-nową-grę), [HU-29](#hu-29-znajdź-grę); decyzje [137](#d-137), [138](#d-138)                                                                                                                                                                   | Ustalone; źródło bazy obiektów do sprawdzenia w architekturze                                                       |
| <span id="d-142" class="anchor"></span>142 | 1.12  | Gra ma stany Zaplanowana, Rozpoczęta i Odwołana, bez stanu „Nieodbyta”. Gdy Sprawa ustali, że Gra się nie odbyła, Gra zostaje „Rozpoczęta”, a skutek opisują Wypłata „Anulowana” i Wpłaty „Do zwrotu”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Skutek dotyczy pieniędzy, które opisują już stany Wypłaty i Wpłaty; mniej stanów do utrzymania. „Nieodbyta” we wzorze promotora oznacza co innego (pacjent nie przyszedł).                                                                                                                                                                                           | Decyzje [57](#d-57), [70](#d-70), [77](#d-77)                                                                                                                                                                                                                      | Ustalone na razie                                                                                                   |
| <span id="d-143" class="anchor"></span>143 | 1.12  | Konto ma stany Aktywne, Zablokowane czasowo i Zablokowane trwale. Blokada tworzenia Gier jest osobnym atrybutem Konta, bo nie blokuje zapisów.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Środki z decyzji [129](#d-129) mają różny zakres: blokada Konta zatrzymuje zapisy i tworzenie Gier, a blokada tworzenia Gier tylko tworzenie.                                                                                                                                                                                                                        | Decyzja [129](#d-129)                                                                                                                                                                                                                                              | Ustalone                                                                                                            |
| <span id="d-144" class="anchor"></span>144 | 1.12  | Słownik według wzoru promotora: grupy „Role użytkowników” i „Obiekty biznesowe”, podział biznesowy, a nie implementacyjny. Konto jest obiektem biznesowym z danymi wspólnymi; Gracz i Organizator odsyłają do tego samego Konta i mają atrybuty swojej roli (Organizator: Rachunek do Wypłat, zaległość). Stany są wartościami atrybutu „stan” albo „status”, z tabelą pod pojęciem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Wzór promotora daje rolom atrybuty, a w TeamUp jedno Konto obsługuje obie role. Odpowiedź na pytanie promotora z 24.11, czy stany są encjami.                                                                                                                                                                                                                        | Słownik – przykład (promotor)                                                                                                                                                                                                                                      | Ustalone; zaległość przeniesiona z Konta do Organizatora (zmienia miejsce atrybutu z decyzji [104](#d-104))         |
| <span id="d-145" class="anchor"></span>145 | 1.12  | Obiekt sportowy zastępuje pojęcie Hala: to hala albo boisko na świeżym powietrzu. W całym dokumencie „koszt hali” to „koszt wynajmu obiektu”, „składka na halę” to „Składka”, a płatność „na hali” to płatność „na miejscu”. Opisy źródeł badań i nazwy serwisów (piłkanahali, Halove) zostają bez zmian.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Gry odbywają się nie tylko na halach, ale też na boiskach na świeżym powietrzu, np. do siatkówki plażowej.                                                                                                                                                                                                                                                           | Rayan (przegląd słownika 1.12); decyzja [141](#d-141)                                                                                                                                                                                                              | Ustalone; zmienia nazwę z decyzji [141](#d-141)                                                                     |
| <span id="d-146" class="anchor"></span>146 | 1.12  | Historie przenumerowane po kolei w kolejności epik: [E-01](#e-01-tworzenie-i-prowadzenie-gry) [HU-01](#hu-01-dodaj-nową-grę)–[HU-07](#hu-07-dowiedz-się-o-niepełnym-składzie-przed-grą), [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu) [HU-08](#hu-08-zobacz-kto-zapłacił)–[HU-14](#hu-14-włącz-rozliczenie-miesięczne), [E-03](#e-03-zapis-na-grę) [HU-15](#hu-15-zapisz-się-na-listę-gry)–[HU-25](#hu-25-poproś-o-powiadomienie-o-wolnym-miejscu), [E-04](#e-04-informacje-o-grze-i-historia-gier) [HU-26](#hu-26-zobacz-z-kim-grasz)–[HU-28](#hu-28-przeglądaj-gry-które-organizujesz), [E-05](#e-05-znajdowanie-gier) [HU-29](#hu-29-znajdź-grę), [E-06](#e-06-granie-z-wiarygodnymi-ludźmi) [HU-30](#hu-30-zgłoś-grę-albo-konto)–[HU-34](#hu-34-dowiedz-się-o-sprawie-która-cię-dotyczy). Warunki odbioru mają kody WO-numer historii-numer warunku (np. [WO-01-3](#wo-01-3)); odwołania do warunków w tekście używają tych kodów. Stara → nowa numeracja: 11→01, 12→02, 13→03, 14→04, 15→05, 16→06, 17→07, 18→08, 19→09, 20→10, 21→11, 22→12, 23→13, 24→14, 01→15, 02→16, 03→17, 04→18, 05→19, 06→20, 07→21, 08→22, 09→23, 10→24, 25→25, 26→26, 27→27, 28→28, 34→29, 29→30, 30→31, 31→32, 32→33, 33→34. | Numeracja według kolejności pisania była tymczasowa; kody warunków pozwalają odwoływać się do nich z diagramów i testów.                                                                                                                                                                                                                                             | Rayan (1.12)                                                                                                                                                                                                                                                       | Ustalone                                                                                                            |
| <span id="d-147" class="anchor"></span>147 | 1.12  | Epiki przenumerowane po kolei po rozwiązaniu dawnej [E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu) (decyzja [86](#d-86)): [E-01](#e-01-tworzenie-i-prowadzenie-gry) bez zmian, [E-03](#e-03-zapis-na-grę)→[E-02](#e-02-zbiórka-pieniędzy-za-wynajem-obiektu), [E-04](#e-04-informacje-o-grze-i-historia-gier)→[E-03](#e-03-zapis-na-grę), [E-05](#e-05-znajdowanie-gier)→[E-04](#e-04-informacje-o-grze-i-historia-gier), [E-06](#e-06-granie-z-wiarygodnymi-ludźmi)→[E-05](#e-05-znajdowanie-gier), E-07→[E-06](#e-06-granie-z-wiarygodnymi-ludźmi). Numery historii (decyzja [146](#d-146)) i kody warunków odbioru się nie zmieniają. Odwołania do epik w całym dokumencie, także w dzienniku decyzji, używają nowej numeracji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Luka w numeracji po rozwiązanej epice myliłaby na diagramach przypadków użycia; historie są już numerowane po kolei w kolejności epik (decyzja [146](#d-146)), więc epiki też.                                                                                                                                                                                       | Rayan (1.12)                                                                                                                                                                                                                                                       | Ustalone                                                                                                            |
| <span id="d-148" class="anchor"></span>148 | 2.12  | Logowanie przez Facebooka wchodzi do systemu docelowego (wcześniej logowanie przez Apple i Facebooka było poza zakresem).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Część Graczy trafia do TeamUp z linku otwartego w aplikacji Facebooka; logowanie tym samym kontem zmniejsza tarcie. Szczegóły po researchu połączenia z Facebookiem.                                                                                                                                                                                                 | Rayan (2.12)                                                                                                                                                                                                                                                       | Do potwierdzenia                                                                                                    |
| <span id="d-149" class="anchor"></span>149 | 2.12  | Cała logika biznesowa i odczyty danych przechodzą przez serwer aplikacji Next.js (K2). Wyjątek: logowanie przez Supabase Auth (K3). Baza przechowuje dane i pilnuje ograniczeń, a zapis na ostatnie miejsce wykonuje się w transakcji. Zadania uruchamiane upływem czasu wywołuje Supabase Cron (K5), a ich logika jest w K2. Reguły RLS blokują bezpośrednie zapisy z przeglądarki.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Wiele reguł przejść stanów w jednym miejscu (sprawdzanie, testy, diagnozowanie błędów); skala projektu (monolit modułowy); możliwość użycia tych samych endpointów przez aplikację mobilną; gotowe uwierzytelnianie zmniejsza ryzyko błędów bezpieczeństwa. Doprecyzowuje decyzję [4](#d-4).                                                                         | Rayan (2.12); przykład architektury promotora                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-150" class="anchor"></span>150 | 2.12  | Diagramy aktywności powstają dla pięciu głównych procesów: utworzenie i udostępnienie Gry ([AD-01](#ad-01-utworzenie-i-udostępnienie-gry)), zapis na Grę ([AD-02](#ad-02-zapis-na-grę)), wypisanie z Listy Gry ([AD-03](#ad-03-wypisanie-z-listy-gry)), rozliczenie Wpłaty poza serwisem ([AD-04](#ad-04-rozliczenie-wpłaty-poza-serwisem)) i rozliczenie Gry z płatnością online ([AD-05](#ad-05-rozliczenie-gry-z-płatnością-online)). Tory są oznaczone kodami U, K i Z z architektury.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Procesy z głównej drogi wartości, z największą liczbą rozgałęzień, oczekiwania na upływ czasu albo kilku uczestników; razem obejmują życie Gry od utworzenia do rozliczenia. Kody w torach według przykładu architektury promotora.                                                                                                                                  | Standard dokumentacji promotora; przykład architektury (promotor)                                                                                                                                                                                                  | Ustalone; szósty diagram: decyzja [162](#d-162)                                                                     |
| <span id="d-151" class="anchor"></span>151 | 14.12 | Termin wpłaty zostaje usunięty z systemu. Gracz w Grze z płatnością poza serwisem płaci do rozpoczęcia Gry albo na miejscu i do rozpoczęcia Gry może zmienić sposób płatności w statusie „Do zapłaty”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Termin dotyczył tylko płatności poza serwisem i był jedynie sugestią: niczego nie uruchamiał i niewiele mówił. Większość Graczy płaci i tak na miejscu. Przy płatności online pieniądze można odzyskać, bo Wypłata czeka 24–48 h, a poza serwisem Gracz nie ma jak odzyskać przedpłaty za Grę, która się nie odbyła, więc lepiej, żeby płacił, gdy przyjdzie.        | Rayan (14.12); obserwacja grup ([OB2](TeamUp-zalacznik-A.docx#ob2)); decyzje [32](#d-32), [95](#d-95)                                                                                                                                                              | Ustalone; zastępuje decyzje [24](#d-24), [32](#d-32), [95](#d-95)                                                   |
| <span id="d-152" class="anchor"></span>152 | 14.12 | Organizator zaznacza przy tworzeniu Gry, że gra. Zajmuje wtedy jedno miejsce z limitu miejsc bez Zapisu i bez Wpłaty i jest wliczany do podziału kosztu wynajmu obiektu. Wypłata to koszt wynajmu obiektu pomniejszony o udział Organizatora, a Nadwyżka wraca tylko do Graczy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Wypłata powstaje przy rozpoczęciu Gry, gdy liczba grających jest już znana, więc udział Organizatora da się policzyć ostatecznie. Organizator nie płaci sam sobie (i nie ponosi prowizji operatora płatności).                                                                                                                                                       | Rayan (14.12); decyzje [30](#d-30), [67](#d-67), [68](#d-68)                                                                                                                                                                                                       | Ustalone; zamyka otwartą kwestię z decyzji [68](#d-68)                                                              |
| <span id="d-153" class="anchor"></span>153 | 14.12 | Niespłacona zaległość Organizatora (decyzja [104](#d-104)) przepada po 3 miesiącach od powstania.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Organizator, który nie wraca, i tak nie zostanie obciążony; nieograniczone przechowywanie zaległości nie daje wartości.                                                                                                                                                                                                                                              | Rayan (14.12); decyzja [104](#d-104)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-154" class="anchor"></span>154 | 14.12 | Gdy weryfikacja Rachunku do Wypłat u operatora płatności się nie powiedzie, Organizator widzi to w ustawieniach Rachunku do Wypłat i może spróbować ponownie.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Najprostsza i najbardziej zrozumiała reakcja; szczegóły błędu podaje operator płatności.                                                                                                                                                                                                                                                                             | Rayan (14.12); [HU-10](#hu-10-podłącz-rachunek-do-wypłat)                                                                                                                                                                                                          | Ustalone                                                                                                            |
| <span id="d-155" class="anchor"></span>155 | 14.12 | Godzina zakończenia jest obowiązkową cechą Gry. W widokach Gier Gra od godziny rozpoczęcia jest oznaczona jako rozpoczęta, a po godzinie zakończenia jako zakończona; stany w Słowniku się nie zmieniają (decyzja [142](#d-142)). Terminy z decyzji [112](#d-112) nadal liczy się od rozpoczęcia Gry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Gracz musi wiedzieć, do której gra (np. żeby zaplanować powrót). Oznaczenie „rozpoczęta” w trakcie Gry jest czytelniejsze niż „odbyta”, a „zakończona” (wcześniej „odbyta”) nie przesądza, czy Gra się odbyła; to ustala tylko Sprawa.                                                                                                                               | Rayan (14.12)                                                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-156" class="anchor"></span>156 | 14.12 | „Informacje praktyczne” zmieniają nazwę na „Informacje dodatkowe” w całej dokumentacji.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Tak nazywa je interfejs; nazwa jest czytelniejsza i dobrze uzupełnia się z danymi obowiązkowymi Gry.                                                                                                                                                                                                                                                                 | Rayan (14.12); projekt interfejsu                                                                                                                                                                                                                                  | Ustalone                                                                                                            |
| <span id="d-157" class="anchor"></span>157 | 14.12 | Epika [E-05](#e-05-znajdowanie-gier) nazywa się „Znajdowanie Gier” i zostaje z jedną historią ([HU-29](#hu-29-znajdź-grę)).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Lista obejmuje także pełne Gry, na które można zapisać się na Listę rezerwową albo poprosić o powiadomienie. Lista i mapa to jedna historia (decyzja [138](#d-138)), a znajdowanie Gier to osobny cel Gracza, który nie pasuje do innych epik.                                                                                                                       | Rayan (14.12); decyzja [138](#d-138)                                                                                                                                                                                                                               | Ustalone                                                                                                            |
| <span id="d-158" class="anchor"></span>158 | 14.12 | TeamUp jest na początku rozwijany dla siatkówki; kolejne sporty są planowane w dalszym rozwoju.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Badania dotyczyły grup siatkarskich; model Gry (Obiekt sportowy, skład, Cena) pasuje też do innych aktywności, więc aplikacja jest dobrą bazą do rozszerzenia.                                                                                                                                                                                                       | Rayan (14.12)                                                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-159" class="anchor"></span>159 | 14.12 | Gra na ustawienia, Pozycje oraz historie HU-17 i HU-18 należą do drugiej iteracji i zostaną opisane po zebraniu opinii użytkowników. Lista Pozycji jest znana autorowi i nie wymaga osobnej rozmowy z [O2](TeamUp-zalacznik-A.docx#o2).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Funkcja ma priorytet niski (decyzja [10](#d-10)), a jej szczegóły zależą od tego, jak Gracze będą korzystać z podstawowej wersji.                                                                                                                                                                                                                                    | Rayan (14.12); decyzje [10](#d-10), [80](#d-80)                                                                                                                                                                                                                    | Ustalone                                                                                                            |
| <span id="d-160" class="anchor"></span>160 | 14.12 | Wersja końcowa dokumentacji: priorytety historii są ostateczne; Pomysły odłożone, Kandydaci na kolejne historie, Otwarte kwestie oraz kwestie wewnętrzne (karta projektu, dziennik użycia AI) przeniesiono do notatki wewnętrznej; usunięto opisy notacji znanej z wytycznych promotora.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Dokumentacja opisuje tylko zakres systemu docelowego i decyzje, bez materiałów roboczych.                                                                                                                                                                                                                                                                            | Rayan (14.12)                                                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-161" class="anchor"></span>161 | 14.12 | Gra ma opcjonalną Cenę dla posiadaczy karty Multisport, gdy Obiekt sportowy ma umowę z operatorem karty. Organizator podaje ją przy tworzeniu Gry, a strona Gry i treść posta pokazują obie Ceny. Gracz przy zapisie zaznacza, że ma kartę, i płaci Cenę dla posiadaczy karty, w obu Trybach płatności Gry; przy płatności online jest ona powiększona o prowizję operatora płatności. Kartę Gracz okazuje przy wejściu na obiekt, TeamUp jej nie sprawdza. Organizator widzi przy Liście Gry, kto zapisał się z kartą ([HU-08](#hu-08-zobacz-kto-zapłacił)). Gdy Wpłaty mają różne Ceny, Nadwyżka wraca proporcjonalnie do kwoty Wpłaty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Część Graczy płaci kartą Multisport; bez tej informacji dopytują Organizatora. Cena tylko informacyjna kazałaby posiadaczowi karty płacić online więcej niż jego udział (decyzja [30](#d-30)).                                                                                                                                                                       | Rayan (14.12); posty na grupie ([OB1](TeamUp-zalacznik-A.docx#ob1))                                                                                                                                                                                                | Ustalone; karta przy Zapisie: decyzja [173](#d-173) |
| <span id="d-162" class="anchor"></span>162 | 14.12 | Diagramy aktywności: dochodzi [AD-06](#ad-06-odwołanie-gry) „Odwołanie Gry”; elementy diagramów mają kody (A – akcja, D – decyzja, T – zdarzenie czasowe); upływ czasu jest pokazany zdarzeniami czasowymi i obszarami przerywalnymi, a alternatywne ścieżki łączą węzły scalenia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Odwołanie spełnia kryteria z decyzji [150](#d-150) (dwa tryby płatności, rozstrzyganie Wpłat, zwroty, wiadomości). Kody pozwalają odwołać się do elementów diagramu w opisie; zdarzenia czasowe i węzły scalenia usuwają nieosiągalne gałęzie i niejawne złączenia.                                                                                                  | Weryfikacja promptem promotora (14.12)                                                                                                                                                                                                                             | Ustalone                                                                                                            |
| <span id="d-163" class="anchor"></span>163 | 14.12 | [HU-03](#hu-03-włącz-serię-gier) nazywa się „Włącz Serię Gier”; wyłączenie Serii jest jej warunkiem odbioru ([WO-03-5](#wo-03-5)). [HU-28](#hu-28-przeglądaj-gry-które-organizujesz) zostaje jedną historią obejmującą Gry i Serie Gier.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Tytuł ma odpowiadać treści historii. Widok Serii jest częścią jednego przeglądu tego, co Organizator prowadzi (decyzja [127](#d-127)).                                                                                                                                                                                                                               | Rayan (14.12); weryfikacja promptem promotora                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-164" class="anchor"></span>164 | 14.12 | Każda historia ma autora i status: „zaakceptowana” (opisana w tej wersji) albo „druga iteracja” ([HU-14](#hu-14-włącz-rozliczenie-miesięczne), HU-17, HU-18).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Atrybuty wymagane przez standard dokumentacji promotora.                                                                                                                                                                                                                                                                                                             | Standard promotora (prompt 3)                                                                                                                                                                                                                                      | Ustalone                                                                                                            |
| <span id="d-165" class="anchor"></span>165 | 14.12 | W zapisie na Grę liczy się to, czy Gracz jest zalogowany, a nie to, czy ma Konto; Słownik definiuje bycie zalogowanym. Gracz to osoba, która szuka Gier, zapisuje się na nie i w nich gra.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Osoba z Kontem, która nie jest zalogowana w danej przeglądarce, przechodzi przez zapis tak samo jak Gracz bez Konta. Gracz przegląda Katalog Gier ([HU-29](#hu-29-znajdź-grę)) i zgłasza Gry ([WO-30-3](#wo-30-3)), także zanim się zapisze.                                                                                                                         | Weryfikacja promptem promotora (14.12)                                                                                                                                                                                                                             | Ustalone                                                                                                            |
| 166                                        | 14.12 | Granice systemu: poza zakresem są czat, grupy i funkcje społecznościowe, profil gracza, organizowanie Gier w imieniu Organizatorów, publikowanie postów w grupach na Facebooku, aplikacja mobilna i logowanie przez Apple oraz sporty inne niż siatkówka; opisuje je rozdział „Wstęp i ogólny opis systemu”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Komunikacja i społeczności są już w Messengerze; aplikacja ma upraszczać pracę Organizatora; aplikacja mobilna i logowanie przez Apple wymagają kosztów, których darmowy projekt nie udźwignie; publikowania w grupach nie pozwalają zasady Facebooka.                                                                                                               | Rayan (14.12)                                                                                                                                                                                                                                                      | Ustalone; uzupełnia decyzję [160](#d-160)                                                                           |
| <span id="d-167" class="anchor"></span>167 | 23.12 | Serwer aplikacji (K2) łączy się z bazą (K4) przez ORM Drizzle. Klient Supabase służy tylko do logowania i sesji (K3). Źródłem prawdy o strukturze bazy są migracje SQL w `supabase/migrations`; opis tabel dla Drizzle generuje się z bazy. | Cała logika zostaje na serwerze, transakcje (np. zajęcie ostatniego miejsca, decyzja 16) są w TypeScripcie, a reguły łatwiej testować. Odrzucono klienta Supabase do wszystkiego, bo transakcje musiałyby być funkcjami w bazie. | Rayan (23.12); decyzja [149](#d-149) | Ustalone; doprecyzowuje decyzję 149 i relację R7 |
| <span id="d-168" class="anchor"></span>168 | 23.12 | Każde zapisanie się na Grę tworzy nowy Zapis z własną Wpłatą. Gracz może mieć najwyżej jeden Zapis na Grę w stanie innym niż „Wypisany”; pilnuje tego częściowy indeks unikalny w bazie. Uwaga do implementacji: widok Organizatora grupuje wypisanych po Graczu, żeby wielokrotne zapisy i wypisania nie zaśmiecały listy. | Po ponownym zapisie poprzednia Wpłata „Do zwrotu” zostaje nietknięta, a wygaśnięcie nowego Zapisu tymczasowego nie usuwa historii. Odrzucono osobną tabelę trzymanych miejsc i wiele Wpłat w jednym Zapisie. | Rayan (23.12); decyzja [89](#d-89) | Ustalone; zmienia decyzję 89 |
| <span id="d-169" class="anchor"></span>169 | 23.12 | Baza przechowuje tylko stany Gry „Zaplanowana” i „Odwołana”. „Rozpoczęta” i „zakończona” są wyliczane z godziny rozpoczęcia i zakończenia. | Wartości, którą da się wyliczyć, nie zapisujemy, bo mogłaby się rozjechać z godziną Gry. | Rayan (23.12); decyzje [142](#d-142), [155](#d-155) | Ustalone; doprecyzowuje decyzje 142 i 155 |
| <span id="d-170" class="anchor"></span>170 | 23.12 | Lista poziomów z ekranu DG-01 jest ostateczna: Nowicjusz (D), Początkujący (DD), Rekreacyjny (C), Rekreacyjny+ (CC), Średniozaawansowany (B), Średniozaawansowany+ (BB), Zaawansowany (A), Wyczynowy (AA), razem z opisami z ekranu. Gra może mieć kilka poziomów. | Zgodne z oznaczeniami na grupach na Facebooku. | Rayan (23.12); ekran DG-01 | Ustalone; zamyka kwestię z `docs/ekrany.md` (DG-01) |
| <span id="d-171" class="anchor"></span>171 | 23.12 | Wybór Gra publiczna albo prywatna (WO-01-6) ma priorytet średni, jak Katalog Gier (HU-29), i nie wchodzi do MVP. | Bez Katalogu Gier ten wybór niczego nie zmienia. | Rayan (23.12); [HU-29](#hu-29-znajdź-grę) | Ustalone; zmienia priorytet WO-01-6 |
| <span id="d-172" class="anchor"></span>172 | 23.12 | Seria Gier powtarza się w wybrane dni tygodnia, jak budzik. Powtarzanie „co ile dni” odpada. Rzadsze Gry, np. raz w miesiącu, Organizator dodaje ręcznie. | Stałe ekipy grają zwykle w te same dni tygodnia, a prosty wybór wystarcza. | Rayan (23.12); [HU-03](#hu-03-włącz-serię-gier), ekran DG-01 | Ustalone; upraszcza HU-03 |
| <span id="d-173" class="anchor"></span>173 | 23.12 | Sposób płatności i karta Multisport są zapisane przy Zapisie, a nie przy Wpłacie. Gracz wybiera je przy zapisie, także na Listę rezerwową. Wpłata powstaje, gdy Gracz trafia na Listę Gry, i dopiero wtedy może zmienić sposób płatności. | Rezerwowy awansuje automatycznie, więc wybór musi być znany wcześniej, a Wpłaty jeszcze wtedy nie ma. | Rayan (23.12); decyzje [103](#d-103), [161](#d-161) | Ustalone; zmienia miejsce atrybutów z decyzji 103 i 161 |
| <span id="d-174" class="anchor"></span>174 | 24.12 | Opisy ośmiu poziomów: D – „Dopiero zaczyna, nie ma doświadczenia w siatkówce.”; DD – „Ma za sobą kilka gier i wciąż uczy się podstaw.”; C – „Gra rekreacyjnie, błędy zdarzają się często.”; CC – „Gra rekreacyjnie, zna podstawy i chce się rozwijać.”; B – „Dobrze kontroluje piłkę i atakuje, błędy zdarzają się rzadziej.”; BB – „Ma doświadczenie z drużyny, szybki i mocny atak, dobrze porusza się po boisku.”; A – „Atakuje mocno, gra blokiem, zagrywa z wyskoku lub flotem. Poziom 3–6 ligi TKKF.”; AA – „Gra kombinacyjnie, na wysokim poziomie na swojej pozycji. Poziom 3 ligi lub 1–2 ligi TKKF.” | Opisy powstały na podstawie skali z grupy siatkarskiej na Facebooku; na ekranach opis miały tylko poziomy B i BB. | Rayan (24.12); skala poziomów z grupy siatkarskiej na Facebooku; decyzja [170](#d-170) | Ustalone; zastępuje opisy z ekranów, nazwy z decyzji 170 zostają |
| <span id="d-175" class="anchor"></span>175 | 27.12 | E-maile z TeamUp, w tym kody logowania, wysyła Resend z domeny mail.letsteamup.pl. | Domyślna wysyłka Supabase jest tylko do testów (2 wiadomości na godzinę). Własna domena nadawcy jest wiarygodniejsza dla Gracza, a darmowy plan wystarcza na MVP. | Rayan (27.12) | Ustalone; domyka wybór dostawcy Z2 |
| <span id="d-176" class="anchor"></span>176 | 27.12 | Logowanie przez Google wchodzi po MVP. W MVP osoba loguje się tylko kodem z e-maila. | Kod działa w każdej przeglądarce, także w Messengerze, i wystarcza do założenia Konta. | Rayan (27.12); decyzja [7](#d-7) | Ustalone; zmienia decyzję 7 |
| <span id="d-177" class="anchor"></span>177 | 27.12 | Organizator nie może zapisać się na własną Grę, ani na Listę Gry, ani na Listę rezerwową. | Gdy gra, zaznacza to przy tworzeniu Gry i ma miejsce bez Zapisu (decyzja [152](#d-152)). Z Zapisem zająłby drugie miejsce i płacił sam sobie. | Rayan (27.12); [HU-15](#hu-15-zapisz-się-na-listę-gry) | Ustalone; uzupełnia decyzję 152 |
| <span id="d-178" class="anchor"></span>178 | 27.12 | Przy płatności poza serwisem zapisany Gracz od zapisu widzi Cenę na aktualną liczbę grających: do minimum koszt dzieli się przez minimum, powyżej przez liczbę grających, razem z Organizatorem, który gra. Do rozpoczęcia Gry może spaść albo wzrosnąć, ale nigdy ponad Cenę początkową. Od rozpoczęcia jest ostateczna. Kto zapłacił wcześniej inną kwotę, od rozpoczęcia widzi dopłatę albo zwrot i rozlicza je z Organizatorem poza serwisem; status Wpłaty się nie zmienia. | Gracz nie płaci zawyżonej Ceny, gdy przyjdzie więcej osób niż minimum, a zapłacić może przed Grą albo dopiero na miejscu. Organizatorzy i tak dzielą koszt brakujących osób (decyzja 29). | Rayan (27.12); decyzje [30](#d-30), [152](#d-152), [161](#d-161) | Ustalone; zmienia decyzję [123](#d-123); zastąpiona decyzją [179](#d-179) |
| <span id="d-179" class="anchor"></span>179 | 28.12 | Przy płatności poza serwisem nie ma minimalnej liczby Graczy. Cena jest stała: koszt wynajmu obiektu podzielony przez limit miejsc. Minimum zostaje tylko przy płatności online.                                                                                                                                                                                                                                                                                                 | Zmienna Cena wymagała od Gracza zrozumienia, dlaczego kwota spada i rośnie, a od obu stron dopłat i zwrotów poza serwisem. Przy płatności online Nadwyżkę zwraca system. Ryzyko pustych miejsc ponosi Organizator, który może ustawić niższy limit miejsc. | Rayan (28.12); decyzje [30](#d-30), [123](#d-123), [178](#d-178) | Ustalone; zmienia decyzję [30](#d-30), zastępuje [123](#d-123) i [178](#d-178) |
