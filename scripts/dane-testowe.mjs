// Dane testowe do Strony Gry: Konto, jeden Obiekt sportowy i jedna Gra za tydzień.
// Uruchomienie: node scripts/dane-testowe.mjs <id użytkownika z Supabase Auth>
// Można uruchamiać wielokrotnie: Obiekt i Gra mają stałe id, więc są aktualizowane, a nie dodawane.
import postgres from "postgres";

const ID_OBIEKTU = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e01";
const ID_GRY = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e02";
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

    // Godziny liczone w strefie Europe/Warsaw, żeby zmiana czasu ich nie przesuwała.
    // Kwoty w groszach. Numer do BLIK-a jest celowo nieprawdziwy.
    await tx`
      insert into public.games (
        id, organizer_id, venue_id, starts_at, ends_at, levels, squad_type,
        venue_cost, max_players, min_players, multisport_price, organizer_plays,
        blik_number, cash_allowed, refund_hours, entrance, description, status
      )
      select
        ${ID_GRY}::uuid, ${idKonta}::uuid, ${ID_OBIEKTU}::uuid,
        (dzien + time '19:30') at time zone 'Europe/Warsaw',
        (dzien + time '21:00') at time zone 'Europe/Warsaw',
        '{B,BB}'::public.game_level[], 'mixed',
        20000, 12, 8, 1500, true,
        '000 000 000', true, 3,
        'Wejście od strony parkingu, drugie piętro.',
        'Weźcie wodę i buty na halę. Składy losujemy na miejscu.',
        'planned'
      from (select (now() at time zone 'Europe/Warsaw')::date + 7 as dzien) as termin
      on conflict (id) do update set
        organizer_id = excluded.organizer_id, venue_id = excluded.venue_id,
        starts_at = excluded.starts_at, ends_at = excluded.ends_at,
        levels = excluded.levels, squad_type = excluded.squad_type,
        venue_cost = excluded.venue_cost, max_players = excluded.max_players,
        min_players = excluded.min_players, multisport_price = excluded.multisport_price,
        organizer_plays = excluded.organizer_plays, blik_number = excluded.blik_number,
        cash_allowed = excluded.cash_allowed, refund_hours = excluded.refund_hours,
        entrance = excluded.entrance, description = excluded.description,
        status = excluded.status, cancel_reason = null`;
  });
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

  console.log("Gotowe: Konto, Obiekt sportowy i Gra są w bazie.");
  console.log(`Testowa Gra: http://localhost:3000/gra/${ID_GRY}`);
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
