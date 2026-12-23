-- Model danych MVP. Opis: docs/model-danych.md, uzasadnienia: decyzje 167-173.
-- Czas: timestamptz. Kwoty: grosze jako liczby całkowite (16,67 zł = 1667).

-- ---------------------------------------------------------------------------
-- Typy: zamknięte listy wartości
-- ---------------------------------------------------------------------------

-- Stany Serii Gier: Aktywna, Wyłączona
create type public.series_status as enum ('active', 'disabled');

-- Stany Gry: Zaplanowana, Odwołana. „Rozpoczęta” i „zakończona” wynikają z godzin Gry (decyzja 169)
create type public.game_status as enum ('planned', 'cancelled');

-- Poziomy od Nowicjusza (D) do Wyczynowego (AA) (decyzja 170)
create type public.game_level as enum ('D', 'DD', 'C', 'CC', 'B', 'BB', 'A', 'AA');

-- Rodzaj składu: mieszany, damski, męski
create type public.squad_type as enum ('mixed', 'women', 'men');

-- Stany Zapisu: Zapisany tymczasowo, Zapisany na Grę, Zapisany tymczasowo na Liście rezerwowej,
-- Na Liście rezerwowej, Wypisany, Usunięty
create type public.signup_status as enum (
  'pending', 'confirmed', 'waitlist_pending', 'waitlist_confirmed', 'withdrawn', 'removed'
);

-- Sposób płatności poza serwisem
create type public.payment_method as enum ('blik', 'cash');

-- Statusy Wpłaty: Do zapłaty, Czeka na potwierdzenie, Potwierdzona, Niepotwierdzona, Do zwrotu
create type public.payment_status as enum (
  'to_pay', 'awaiting_confirmation', 'confirmed', 'not_confirmed', 'to_refund'
);

-- ---------------------------------------------------------------------------
-- Tabele
-- ---------------------------------------------------------------------------

-- Konto. Ten sam numer co w Supabase Auth, dlatego id nie ma wartości domyślnej; e-mail zostaje w Auth
create table public.profiles (
  id uuid primary key references auth.users (id),
  created_at timestamptz not null default now(),
  name text not null
);

-- Obiekt sportowy
create table public.venues (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text, -- puste przy własnym adresie bez nazwy
  address text not null,
  city text not null
);

-- Gra
create table public.games (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  organizer_id uuid not null references public.profiles (id),
  venue_id uuid not null references public.venues (id),
  series_id uuid, -- klucz obcy dodany niżej, bo game_series jeszcze nie istnieje
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  levels public.game_level[] not null,
  squad_type public.squad_type not null,
  venue_cost integer not null,
  max_players integer not null,
  min_players integer,
  multisport_price integer,
  organizer_plays boolean not null default false, -- zajmuje jedno miejsce bez Zapisu
  blik_number text not null, -- serwer wysyła go tylko Graczom z Listy Gry i Organizatorowi
  cash_allowed boolean not null default false,
  refund_hours integer not null default 3, -- koniec Okresu zwrotu, w godzinach przed Grą
  entrance text,
  parking text,
  directions text,
  court_sector text,
  description text,
  status public.game_status not null,
  cancel_reason text,

  constraint games_ends_after_start check (ends_at > starts_at),
  constraint games_levels_not_empty check (cardinality(levels) > 0),
  constraint games_max_players_positive check (max_players > 0),
  constraint games_min_players_in_range check (min_players between 1 and max_players),
  constraint games_venue_cost_not_negative check (venue_cost >= 0),
  constraint games_multisport_price_not_negative check (multisport_price >= 0),
  constraint games_refund_hours_allowed check (refund_hours in (24, 12, 6, 3, 0))
);

-- Seria Gier. Dni i godziny serwer liczy w strefie Europe/Warsaw
create table public.game_series (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  organizer_id uuid not null references public.profiles (id),
  source_game_id uuid not null references public.games (id), -- wzór danych kolejnych Gier
  weekdays integer[] not null, -- 1 = poniedziałek, 7 = niedziela (decyzja 172)
  lead_days integer not null default 7, -- ile dni wcześniej powstaje kolejna Gra
  ends_on date,
  notify_new_games boolean not null default false,
  generated_until date, -- ślad wykonania zadania (ARCH-3): do tego dnia Gry już powstały
  status public.series_status not null,

  constraint game_series_weekdays_valid check (
    cardinality(weekdays) > 0 and weekdays <@ array[1, 2, 3, 4, 5, 6, 7]
  )
);

-- Gra wskazuje Serię, a Seria Grę źródłową, więc ten klucz może powstać dopiero teraz
alter table public.games
  add constraint games_series_id_fkey foreign key (series_id) references public.game_series (id);

-- Zapis. Każde zapisanie się na Grę to nowy wiersz (decyzja 168)
create table public.signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  game_id uuid not null references public.games (id),
  player_id uuid references public.profiles (id), -- puste, dopóki osoba nie potwierdzi e-maila
  name text, -- name i email: tylko w trakcie zapisu, czyszczone po potwierdzeniu
  email text,
  expires_at timestamptz, -- koniec trzymania miejsca
  waitlisted_at timestamptz, -- wyznacza kolejność na Liście rezerwowej
  withdrawn_at timestamptz, -- czy wypisanie było w Okresie zwrotu (WO-11-4)
  payment_method public.payment_method not null, -- przy Zapisie, nie przy Wpłacie (decyzja 173)
  has_multisport boolean not null default false,
  removal_reason text,
  status public.signup_status not null,

  -- Bez Konta można być tylko w trakcie zapisu
  constraint signups_player_required check (
    player_id is not null or status in ('pending', 'waitlist_pending')
  ),
  -- Zapis tymczasowy zawsze ma termin, a pozostałe nigdy
  constraint signups_expires_at_only_temporary check (
    (expires_at is not null) = (status in ('pending', 'waitlist_pending'))
  ),
  -- Bez tej daty Gracz po cichu trafiłby na koniec kolejki
  constraint signups_waitlisted_at_required check (
    waitlisted_at is not null or status not in ('waitlist_pending', 'waitlist_confirmed')
  ),
  constraint signups_withdrawn_at_required check (
    withdrawn_at is not null or status <> 'withdrawn'
  )
);

-- Wpłata. Powstaje, gdy Zapis przechodzi w stan confirmed
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  signup_id uuid not null unique references public.signups (id), -- najwyżej jedna Wpłata na Zapis
  amount integer not null, -- kwota z chwili powstania Wpłaty
  status public.payment_status not null,
  previous_status public.payment_status, -- do cofnięcia zmiany (WO-11-7, WO-12-4)

  constraint payments_amount_not_negative check (amount >= 0)
);

-- ---------------------------------------------------------------------------
-- Indeksy (klucze główne i signup_id mają je automatycznie)
-- ---------------------------------------------------------------------------

-- Najwyżej jeden Zapis Gracza na Grę w stanie innym niż „Wypisany” (decyzja 168).
-- „Usunięty” też się liczy, więc usunięty Gracz nie zapisze się ponownie
create unique index signups_one_active_per_player
  on public.signups (game_id, player_id)
  where status <> 'withdrawn';

-- Gry Organizatora według terminu
create index games_organizer_id_starts_at_idx on public.games (organizer_id, starts_at);
create index games_venue_id_idx on public.games (venue_id);
create index games_series_id_idx on public.games (series_id);

create index game_series_organizer_id_idx on public.game_series (organizer_id);
create index game_series_source_game_id_idx on public.game_series (source_game_id);

-- Wszystkie Zapisy Gry, także wypisanych (indeks unikalny ich pomija)
create index signups_game_id_idx on public.signups (game_id);
create index signups_player_id_idx on public.signups (player_id);

-- Zadanie czasowe: wygasłe Zapisy tymczasowe (ARCH-3)
create index signups_expires_at_idx on public.signups (expires_at) where expires_at is not null;

-- ---------------------------------------------------------------------------
-- RLS: włączony i bez polityk, więc przeglądarka nie odczyta ani nie zapisze niczego.
-- Serwer łączy się jako właściciel tabel, którego RLS nie dotyczy (decyzja 167)
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.venues enable row level security;
alter table public.games enable row level security;
alter table public.game_series enable row level security;
alter table public.signups enable row level security;
alter table public.payments enable row level security;
