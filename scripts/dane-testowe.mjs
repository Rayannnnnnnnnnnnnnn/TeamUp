// Dane testowe do Strony Gry: Konto, jeden Obiekt sportowy i po jednej Grze na każdy wygląd strony.
// Uruchomienie: node scripts/dane-testowe.mjs <id Organizatora> <id Gracza>
// Oba id są z panelu Supabase (Authentication → Users). Gracz to Twój drugi adres e-mail: zaloguj się nim raz
// na stronie, a skrypt zapisze go na Gry „na Liście Gry”.
// Można uruchamiać wielokrotnie: Obiekt i Gry mają stałe id, więc są aktualizowane (razem z terminami),
// a nie dodawane. Zapisy i Wpłaty w tych testowych Grach skrypt za każdym razem usuwa i tworzy od nowa,
// żeby można było jeszcze raz przećwiczyć zapis. Usuwa też dwie dawne Gry testowe (dopłata i zwrot nadwyżki),
// których po decyzji 179 już nie ma. Innych Gier nie rusza.
// Panel Organizatora (OG-01) zobaczysz po zalogowaniu pierwszym adresem, w każdej z tych Gier.
// Pozostali Gracze to piętnaście testowych Kont z adresami @example.com, na które nikt nie dostanie kodu.
import postgres from "postgres";

const ID_OBIEKTU = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e01";
const ID_GRY_PELNEJ = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e03";
const ID_GRY_Z_OSTATNIM_MIEJSCEM = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e08";
const ID_GRY_PRZED = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e09";
const ID_GRY_PANELU = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e0c";
const ID_GRY_ODWOLANEJ = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e04";
const ID_GRY_ROZPOCZETEJ = "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e06";
// Dawne Gry „z dopłatą” i „ze zwrotem nadwyżki”: skrypt je usuwa (decyzja 179).
const ID_DAWNYCH_GIER = ["5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e0a", "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e0b"];
// Cena w groszach: 400 zł / limit 12, w górę do grosza. Ekran pokazuje kwotę z Wpłaty, więc musi być taka sama.
const KOSZT_400 = 40000;
const CENA_400 = 3334;
const CENA_Z_KARTA = 1500;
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

// Ostatnie imię ma 40 znaków, czyli najwięcej, ile przyjmuje zapis.
const testowiGracze = [
  "Kasia", "Michał", "Zuza", "Bartek", "Tomek", "Iga", "Piotrek", "Ela", "Kuba", "Aleksandra Konstancja Wiśniewska-Nowacka",
].map((imie, i) => ({ id: `5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4f${String(i + 1).padStart(2, "0")}`, imie, nr: i + 1 }));

// Dodatkowe Konta do panelu Organizatora. Osobna lista, żeby Gry wyżej zostały takie, jakie były.
const graczePanelu = ["Marek", "Lena", "Wojtek", "Nina", "Piotr"].map((imie, i) => ({
  id: `5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4f${i + 11}`, imie, nr: i + 11,
}));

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
    id: ID_GRY_ODWOLANEJ,
    poczatek: dzien(sql, 9, "19:30"),
    koniec: dzien(sql, 9, "21:00"),
    stan: "cancelled",
    koszt: KOSZT_400,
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
    // Zaczęła się najwyżej dwie godziny temu i potrwa jeszcze ponad trzy. Drugi adres e-mail jest na Liście Gry
    // i zapłacił przed rozpoczęciem.
    opis: "Rozpoczęta: po zalogowaniu drugim adresem opłacone 33,34 zł (SG-09), bez logowania SG-15",
    id: ID_GRY_ROZPOCZETEJ,
    poczatek: odTeraz(sql, -1),
    koniec: odTeraz(sql, 4),
    koszt: KOSZT_400,
  },
  {
    opis: "Zakończona wczoraj (SG-15)",
    id: "5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e07",
    poczatek: dzien(sql, -1, "19:30"),
    koniec: dzien(sql, -1, "21:00"),
  },
  {
    // Drugi adres e-mail jest na Liście Gry.
    opis: "Na Liście Gry, przed rozpoczęciem: do zapłaty 33,34 zł (SG-06)",
    id: ID_GRY_PRZED,
    poczatek: dzien(sql, 5, "19:30"),
    koniec: dzien(sql, 5, "21:00"),
    koszt: KOSZT_400,
  },
  {
    opis: "Panel Organizatora: pełna, wszystkie statusy Wpłat, 2 osoby w rezerwie, wypisani i usunięty (OG-01)",
    id: ID_GRY_PANELU,
    poczatek: dzien(sql, 4, "19:30"),
    koniec: dzien(sql, 4, "21:00"),
    koszt: KOSZT_400,
  },
];

async function zapiszDane(sql, idKonta, idGracza) {
  // Jedna transakcja: albo zapisze się wszystko, albo nic.
  await sql.begin(async (tx) => {
    for (const id of [idKonta, idGracza]) {
      const [uzytkownik] = await tx`select id from auth.users where id = ${id}`;
      if (!uzytkownik) {
        throw new CzytelnyBlad(
          `W Supabase Auth nie ma użytkownika o id ${id}. ` +
            "Sprawdź id w panelu: Authentication → Users. Nic nie zostało zapisane.",
        );
      }
    }

    // Istniejących Kont nie zmieniamy.
    await tx`
      insert into public.profiles (id, name) values (${idKonta}, 'Rayan'), (${idGracza}, 'Ola')
      on conflict (id) do nothing`;
    await dodajTestowychGraczy(tx);

    await tx`
      insert into public.venues (id, name, address, city)
      values (${ID_OBIEKTU}, 'Hala Wisła', 'ul. Reymonta 22', 'Kraków')
      on conflict (id) do update set
        name = excluded.name, address = excluded.address, city = excluded.city`;

    for (const gra of gry(tx)) await zapiszGre(tx, idKonta, gra);
    await wyczyscZapisy(tx, gry(tx).map(({ id }) => id));
    await wyczyscZapisy(tx, ID_DAWNYCH_GIER);
    await tx`delete from public.games where id in ${tx(ID_DAWNYCH_GIER)}`;
    // Organizator gra, więc do limitu 12 brakuje 11 Zapisów; kolejne dwa trafiają na Listę rezerwową.
    await zapelnijGre(tx, ID_GRY_PELNEJ, 13);
    await zapelnijGre(tx, ID_GRY_Z_OSTATNIM_MIEJSCEM, 10);
    // Organizator i drugi adres e-mail też grają, więc grających jest o dwoje więcej niż testowych Graczy.
    await zapiszNaListeGry(tx, ID_GRY_PRZED, 8, { idGracza, status: "to_pay" });
    await zapiszNaListeGry(tx, ID_GRY_ROZPOCZETEJ, 7, { idGracza, status: "confirmed" });
    await zapiszZapisy(tx, ID_GRY_PANELU, zapisyPanelu(tx, idGracza));
    await zapiszZapisy(tx, ID_GRY_ODWOLANEJ, zapisyOdwolanej(tx, idGracza));
  });
}

// Kwoty w groszach. Numer do BLIK-a jest celowo nieprawdziwy.
async function zapiszGre(tx, idKonta, { id, poczatek, koniec, stan = "planned", powod = null, koszt = 20000 }) {
  await tx`
    insert into public.games (
      id, organizer_id, venue_id, starts_at, ends_at, levels, squad_type,
      venue_cost, max_players, min_players, multisport_price, organizer_plays,
      blik_number, cash_allowed, refund_hours, entrance, description, status, cancel_reason
    )
    values (
      ${id}, ${idKonta}, ${ID_OBIEKTU}, ${poczatek}, ${koniec}, '{B,BB}', 'mixed',
      ${koszt}, 12, null, 1500, true,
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

// Najpierw Wpłaty, bo wskazują na Zapisy.
async function wyczyscZapisy(tx, idGier) {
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

// Konta potrzebują wiersza w auth.users. Puste teksty zamiast null, bo na null Supabase Auth zgłasza błąd.
async function dodajTestowychGraczy(tx) {
  for (const { id, imie, nr } of [...testowiGracze, ...graczePanelu]) {
    await tx`
      insert into auth.users (
        id, instance_id, aud, role, email, created_at, updated_at,
        confirmation_token, recovery_token, email_change, email_change_token_new
      )
      values (
        ${id}, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
        ${`testowy-gracz-${nr}@example.com`}, now(), now(), '', '', '', ''
      )
      on conflict (id) do nothing`;
    await tx`
      insert into public.profiles (id, name) values (${id}, ${imie})
      on conflict (id) do update set name = excluded.name`;
  }
}

// Zapisy confirmed z Wpłatami w Grze za 400 zł: najpierw drugi adres e-mail, potem testowi Gracze z różnymi statusami.
async function zapiszNaListeGry(tx, idGry, iluTestowych, { idGracza, status }) {
  const statusy = ["confirmed", "to_pay", "awaiting_confirmation", "not_confirmed"];
  const osoby = [
    { id: idGracza, status },
    ...testowiGracze.slice(-iluTestowych).map(({ id }, i) => ({ id, status: statusy[i % statusy.length] })),
  ];
  for (const [i, osoba] of osoby.entries()) {
    const [zapis] = await tx`
      insert into public.signups (game_id, player_id, payment_method, status)
      values (${idGry}, ${osoba.id}, 'blik', 'confirmed')
      returning id`;
    // Kolejność na Liście Gry wyznacza czas powstania Wpłaty, a now() jest w całej transakcji takie samo.
    await tx`
      insert into public.payments (signup_id, amount, status, previous_status, created_at)
      values (
        ${zapis.id}, ${CENA_400}, ${osoba.status}, ${osoba.status === "confirmed" ? "awaiting_confirmation" : null},
        now() + ${i}::int * interval '1 millisecond'
      )`;
  }
}

const idGraczaPoImieniu = (imie) => [...testowiGracze, ...graczePanelu].find((gracz) => gracz.imie === imie).id;
const dniTemu = (sql, dni) => sql`now() - ${dni}::int * interval '1 day'`;

// Zapisy do panelu Organizatora, od najstarszego. poprzedni to payments.previous_status: skąd wziął się status Wpłaty.
// „confirmed” przy „Do zwrotu” znaczy, że osoba wypisała się po potwierdzeniu, więc nie ma tam „Cofnij”.
const zapisyPanelu = (sql, idGracza) => [
  // Drugi adres e-mail wypisał się z opłaconą Wpłatą i zapisał ponownie: ma „Do zwrotu” i nową Wpłatę.
  { id: idGracza, stan: "withdrawn", wypisanie: dniTemu(sql, 3), wplata: "to_refund", poprzedni: "confirmed" },
  { imie: "Piotr", stan: "withdrawn", wypisanie: dniTemu(sql, 2), wplata: "awaiting_confirmation" },
  { imie: "Kuba", stan: "removed", wplata: "to_refund", poprzedni: "confirmed" },
  { imie: "Kasia", wplata: "confirmed", poprzedni: "awaiting_confirmation" },
  { imie: "Michał", wplata: "awaiting_confirmation" },
  { id: idGracza, karta: true, wplata: "confirmed", poprzedni: "to_pay" },
  { imie: "Bartek", platnosc: "cash", wplata: "to_pay" },
  { imie: "Zuza", karta: true, wplata: "awaiting_confirmation" },
  { imie: "Tomek", wplata: "not_confirmed" },
  { imie: "Iga", wplata: "to_pay" },
  { imie: "Ela", platnosc: "cash", karta: true, wplata: "to_pay" },
  { imie: "Marek", wplata: "to_pay" },
  { imie: "Lena", wplata: "to_pay" },
  { imie: "Aleksandra Konstancja Wiśniewska-Nowacka", wplata: "awaiting_confirmation" },
  { imie: "Wojtek", stan: "waitlist_confirmed" },
  { imie: "Nina", stan: "waitlist_confirmed", platnosc: "cash" },
];

const zapisyOdwolanej = (sql, idGracza) => [
  { imie: "Piotr", stan: "withdrawn", wypisanie: dniTemu(sql, 2), wplata: "to_refund", poprzedni: "confirmed" },
  { imie: "Kasia", wplata: "to_refund", poprzedni: "confirmed" },
  { id: idGracza, karta: true, wplata: "to_refund", poprzedni: "confirmed" },
  { imie: "Bartek", platnosc: "cash", wplata: "to_pay" },
  { imie: "Tomek", wplata: "not_confirmed" },
  { imie: "Iga", wplata: "to_pay" },
];

async function zapiszZapisy(tx, idGry, zapisy) {
  for (const [i, osoba] of zapisy.entries()) {
    const { id = idGraczaPoImieniu(osoba.imie), stan = "confirmed", platnosc = "blik", karta = false, wypisanie = null } = osoba;
    const kolejnosc = tx`now() + ${i}::int * interval '1 millisecond'`;
    const [zapis] = await tx`
      insert into public.signups (game_id, player_id, payment_method, has_multisport, status, withdrawn_at, waitlisted_at)
      values (${idGry}, ${id}, ${platnosc}, ${karta}, ${stan}, ${wypisanie}, ${stan === "waitlist_confirmed" ? kolejnosc : null})
      returning id`;
    // Na Liście rezerwowej Wpłaty jeszcze nie ma.
    if (!osoba.wplata) continue;
    await tx`
      insert into public.payments (signup_id, amount, status, previous_status, created_at)
      values (${zapis.id}, ${karta ? CENA_Z_KARTA : CENA_400}, ${osoba.wplata}, ${osoba.poprzedni ?? null}, ${kolejnosc})`;
  }
}

async function main() {
  const [idKonta, idGracza] = process.argv.slice(2);
  if (!UUID.test(idKonta) || !UUID.test(idGracza) || idKonta.toLowerCase() === idGracza.toLowerCase()) {
    throw new CzytelnyBlad(
      "Podaj dwa różne id z Supabase (Authentication → Users): najpierw Organizatora, potem Gracza:\n" +
        "  node scripts/dane-testowe.mjs <id Organizatora> <id Gracza>",
    );
  }

  // Te same ustawienia połączenia co w src/db/index.ts.
  const sql = postgres(wczytajAdresBazy(), { prepare: false, ssl: "require", max: 1, connect_timeout: 5 });
  try {
    await zapiszDane(sql, idKonta, idGracza);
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
