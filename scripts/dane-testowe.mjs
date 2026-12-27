// Dane testowe do Strony Gry: Konto, jeden Obiekt sportowy i po jednej Grze na każdy wygląd strony.
// Uruchomienie: node scripts/dane-testowe.mjs <id użytkownika z Supabase Auth>
// Można uruchamiać wielokrotnie: Obiekt i Gry mają stałe id, więc są aktualizowane (razem z terminami),
// a nie dodawane. Zapisy i Wpłaty w tych testowych Grach skrypt za każdym razem usuwa i tworzy od nowa,
// żeby można było jeszcze raz przećwiczyć zapis. Innych Gier nie rusza.
import postgres from "postgres";

const ID_OBIEKTU = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e01";
const ID_GRY_PELNEJ = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e03";
const ID_GRY_Z_OSTATNIM_MIEJSCEM = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e08";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Błąd z treścią napisaną przez nas, więc można ją bezpiecznie wypisać.
class CzytelnyBlad extends Error {}

function wczytajAdresBazy() {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    throw new CzytelnyBlad("Nie udało się wczytać .env.local. Uruchom skrypt z głównego folderu projektu.");
  }
  if (!process.env.DATABASE_URL) throw new CzytelnyBlad("Brak DATABASE_URL w .env.local.");
  return process.env.DATABASE_URL;
}

// Dzień względem dzisiaj i godzina w strefie Europe/Warsaw, żeby zmiana czasu nie przesuwała Gier.
const dzien = (sql, zaIleDni, godzina) =>
  sql`((now() at time zone 'Europe/Warsaw')::date + ${zaIleDni}::int + ${godzina}::time) at time zone 'Europe/Warsaw'`;

// Pełna godzina względem chwili uruchomienia.
const odTeraz = (sql, godziny) => sql`date_trunc('hour', now()) + ${godziny}::int * interval '1 hour'`;

const gry = (sql) => [
  {
    opis: "Wolne miejsca (SG-01)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e02",
    poczatek: dzien(sql, 7, "19:30"),
    koniec: dzien(sql, 7, "21:00"),
  },
  {
    opis: "Pełna, 2 osoby w rezerwie (SG-02)",
    id: ID_GRY_PELNEJ,
    poczatek: dzien(sql, 8, "19:30"),
    koniec: dzien(sql, 8, "21:00"),
  },
  {
    opis: "Ostatnie wolne miejsce",
    id: ID_GRY_Z_OSTATNIM_MIEJSCEM,
    poczatek: dzien(sql, 6, "19:30"),
    koniec: dzien(sql, 6, "21:00"),
  },
  {
    opis: "Odwołana z powodem (SG-14)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e04",
    poczatek: dzien(sql, 9, "19:30"),
    koniec: dzien(sql, 9, "21:00"),
    stan: "cancelled",
    powod: "Hala zamknięta przez awarię ogrzewania.",
  },
  {
    opis: "Odwołana bez powodu (SG-14)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e05",
    poczatek: dzien(sql, 10, "19:30"),
    koniec: dzien(sql, 10, "21:00"),
    stan: "cancelled",
  },
  {
    // Zaczęła się najwyżej dwie godziny temu i potrwa jeszcze ponad trzy.
    opis: "Rozpoczęta (SG-15)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e06",
    poczatek: odTeraz(sql, -1),
    koniec: odTeraz(sql, 4),
  },
  {
    opis: "Zakończona wczoraj (SG-15)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e07",
    poczatek: dzien(sql, -1, "19:30"),
    koniec: dzien(sql, -1, "21:00"),
  },
];

async function zapiszDane(sql, idKonta) {
  // Jedna transakcja: albo zapisze się wszystko, albo nic.
  await sql.begin(async (tx) => {
    const [uzytkownik] = await tx`select id from auth.users where id = ${idKonta}`;
    if (!uzytkownik) {
      throw new CzytelnyBlad(
        `W Supabase Auth nie ma użytkownika o id ${idKonta}. ` +
          "Sprawdź id w panelu: Authentication → Users. Nic nie zostało zapisane.",
      );
    }

    // Istniejącego Konta nie zmieniamy.
    await tx`
      insert into public.profiles (id, name) values (${idKonta}, 'Rayan')
      on conflict (id) do nothing`;

    await tx`
      insert into public.venues (id, name, address, city)
      values (${ID_OBIEKTU}, 'Hala Wisła', 'ul. Reymonta 22', 'Kraków')
      on conflict (id) do update set
        name = excluded.name, address = excluded.address, city = excluded.city`;

    for (const gra of gry(tx)) await zapiszGre(tx, idKonta, gra);
    await wyczyscZapisy(tx);
    // Organizator gra, więc do limitu 12 brakuje 11 Zapisów; kolejne dwa trafiają na Listę rezerwową.
    await zapelnijGre(tx, ID_GRY_PELNEJ, 13);
    await zapelnijGre(tx, ID_GRY_Z_OSTATNIM_MIEJSCEM, 10);
  });
}

// Kwoty w groszach. Numer do BLIK-a jest celowo nieprawdziwy.
async function zapiszGre(tx, idKonta, { id, poczatek, koniec, stan = "planned", powod = null }) {
  await tx`
    insert into public.games (
      id, organizer_id, venue_id, starts_at, ends_at, levels, squad_type,
      venue_cost, max_players, min_players, multisport_price, organizer_plays,
      blik_number, cash_allowed, refund_hours, entrance, description, status, cancel_reason
    )
    values (
      ${id}, ${idKonta}, ${ID_OBIEKTU}, ${poczatek}, ${koniec}, '{B,BB}', 'mixed',
      20000, 12, 8, 1500, true,
      '000 000 000', true, 3,
      'Wejście od strony parkingu, drugie piętro.',
      'Weźcie wodę i buty na halę. Składy losujemy na miejscu.',
      ${stan}, ${powod}
    )
    on conflict (id) do update set
      organizer_id = excluded.organizer_id, venue_id = excluded.venue_id,
      starts_at = excluded.starts_at, ends_at = excluded.ends_at,
      levels = excluded.levels, squad_type = excluded.squad_type,
      venue_cost = excluded.venue_cost, max_players = excluded.max_players,
      min_players = excluded.min_players, multisport_price = excluded.multisport_price,
      organizer_plays = excluded.organizer_plays, blik_number = excluded.blik_number,
      cash_allowed = excluded.cash_allowed, refund_hours = excluded.refund_hours,
      entrance = excluded.entrance, description = excluded.description,
      status = excluded.status, cancel_reason = excluded.cancel_reason`;
}

// Tylko Zapisy i Wpłaty Gier z listy na górze pliku.
async function wyczyscZapisy(tx) {
  const idGier = gry(tx).map(({ id }) => id);
  await tx`
    delete from public.payments
    where signup_id in (select id from public.signups where game_id in ${tx(idGier)})`;
  await tx`delete from public.signups where game_id in ${tx(idGier)}`;
}

// Zapisy tymczasowe ważne przez rok: tylko takie mogą istnieć bez Konta.
async function zapelnijGre(tx, idGry, ileOsob) {
  await tx`
    insert into public.signups (game_id, name, email, expires_at, waitlisted_at, payment_method, status)
    select
      ${idGry}::uuid,
      'Testowy Gracz ' || n,
      'gracz' || n || '@example.com',
      now() + interval '1 year',
      case when n > 11 then now() + n * interval '1 second' end,
      'blik',
      (case when n > 11 then 'waitlist_pending' else 'pending' end)::public.signup_status
    from generate_series(1, ${ileOsob}::int) as n`;
}

async function main() {
  const idKonta = process.argv[2];
  if (!idKonta || !UUID.test(idKonta)) {
    throw new CzytelnyBlad(
      "Podaj id użytkownika z Supabase Auth, np.:\n" +
        "  node scripts/dane-testowe.mjs 00000000-0000-0000-0000-000000000000",
    );
  }

  // Te same ustawienia połączenia co w src/db/index.ts.
  const sql = postgres(wczytajAdresBazy(), { prepare: false, ssl: "require", max: 1, connect_timeout: 5 });
  try {
    await zapiszDane(sql, idKonta);
  } finally {
    await sql.end({ timeout: 5 });
  }

  console.log("Gotowe: Konto, Obiekt sportowy i testowe Gry są w bazie.");
  for (const { opis, id } of gry(sql)) console.log(`${opis}: http://localhost:3000/gra/${id}`);
}

try {
  await main();
} catch (error) {
  // Treść obcego błędu może zawierać adres bazy, więc wypisujemy tylko jego kod.
  console.error(
    error instanceof CzytelnyBlad ? error.message : `Nie udało się zapisać danych. Kod błędu: ${error?.code ?? "nieznany"}`,
  );
  process.exitCode = 1;
}
