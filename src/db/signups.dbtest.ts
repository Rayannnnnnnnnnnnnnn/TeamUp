import { randomUUID } from "node:crypto";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { afterAll, beforeEach, describe, expect, inject, test, vi } from "vitest";

// Prawdziwy kod z signups.ts na prawdziwym Postgresie; podmieniony jest tylko adres bazy.
vi.mock("./index", () => ({ db: drizzle(postgres(inject("dbUrl"), { prepare: false, max: 5 })) }));
const { getHold, getOwnStatus, holdSpot, joinRoster, releaseSpot } = await import("./signups");
const { cleanUpExpiredGames } = await import("./tasks");

// Osobne połączenie do przygotowania danych i trzymania blokady
const sql = postgres(inject("dbUrl"), { max: 3 });
afterAll(() => sql.end());

const blik = { paymentMethod: "blik", hasMultisport: false } as const;
const guest = (name: string) => ({ ...blik, name, email: `${name}@Poczta.pl` });

async function newUser(email = `${randomUUID()}@poczta.pl`) {
  const id = randomUUID();
  await sql`insert into auth.users (id) values (${id})`;
  return { id, email };
}

/** Gra na `free` wolnych miejsc: Organizator nie gra, reszta limitu jest pusta */
async function newGame(free: number, changes: Record<string, unknown> = {}) {
  const organizer = await newUser();
  await sql`insert into profiles (id, name) values (${organizer.id}, 'Organizator')`;
  const [venue] = await sql`insert into venues (address, city) values ('ul. Testowa 1', 'Kraków') returning id`;
  const [game] = await sql`insert into games ${sql({
    organizer_id: organizer.id, venue_id: venue.id, levels: "{B}", squad_type: "mixed", venue_cost: 10000,
    starts_at: new Date(Date.now() + 86_400_000), ends_at: new Date(Date.now() + 90_000_000),
    max_players: free, multisport_price: 1500, cash_allowed: true, blik_number: "000", status: "planned", ...changes,
  })} returning id`;
  return { id: game.id as string, organizer };
}

const signupsOf = (gameId: string) => sql`select * from signups where game_id = ${gameId} order by created_at`;
const paymentsOf = (gameId: string) =>
  sql`select p.* from payments p join signups s on s.id = p.signup_id where s.game_id = ${gameId}`;

async function hold(gameId: string, name: string) {
  const result = await holdSpot(gameId, guest(name), null);
  if (!("holdId" in result)) throw new Error(`Odmowa: ${result.refusal}`);
  return result.holdId;
}

/** Trzyma blokadę Gry, aż wszystkie `actions` na nią czekają, a potem puszcza je naraz. */
async function together<T>(gameId: string, actions: (() => Promise<T>)[], beforeRelease = async () => {}) {
  let running: Promise<T>[] = [];
  await sql.begin(async (tx) => {
    await tx`select id from games where id = ${gameId} for update`;
    running = actions.map((action) => action());
    for (let waiting = 0; waiting < actions.length; ) {
      const [row] = await sql`select count(*)::int as n from pg_stat_activity where wait_event_type = 'Lock'`;
      waiting = row.n;
    }
    await beforeRelease();
  });
  return Promise.all(running);
}

const untilExpired = async (holdId: string) => {
  const [row] = await sql`select expires_at from signups where id = ${holdId}`;
  await new Promise((resolve) => setTimeout(resolve, row.expires_at.getTime() - Date.now() + 20));
};

describe("Wyścig o ostatnie miejsce (decyzja 16)", () => {
  test("dwie niezalogowane osoby naraz: miejsce dostaje dokładnie jedna", async () => {
    const game = await newGame(1);
    const results = await together(game.id, [
      () => holdSpot(game.id, guest("ala"), null),
      () => holdSpot(game.id, guest("ola"), null),
    ]);
    expect(results.filter((result) => "holdId" in result)).toHaveLength(1);
    expect(results).toContainEqual({ refusal: "full" });
    expect(await signupsOf(game.id)).toHaveLength(1);
  });

  test("zalogowany i niezalogowany naraz: miejsce dostaje dokładnie jeden", async () => {
    const game = await newGame(1);
    const user = await newUser();
    const results = await together<object>(game.id, [
      () => joinRoster({ gameId: game.id, user, holdId: null, choices: blik, name: "Ala" }),
      () => holdSpot(game.id, guest("ola"), null),
    ]);
    expect(results).toContainEqual({ refusal: "full" });
    expect(await signupsOf(game.id)).toHaveLength(1);
  });

  test("dziesięć osób na trzy miejsca, bez ustawiania kolejności", async () => {
    const game = await newGame(3);
    const results = await Promise.all(Array.from({ length: 10 }, (_, i) => holdSpot(game.id, guest(`osoba${i}`), null)));
    expect(results.filter((result) => "holdId" in result)).toHaveLength(3);
    expect(await signupsOf(game.id)).toHaveLength(3);
  });
});

describe("Kod w chwili, gdy mija czas, a zapisuje się ktoś nowy (WO-15-5)", () => {
  async function race(secondsLeft: number, beforeRelease: (holdId: string) => Promise<void>, newFirst = false) {
    const game = await newGame(1);
    const holdId = await hold(game.id, "ala");
    const user = await newUser("ala@poczta.pl");
    await sql`update signups set expires_at = ${new Date(Date.now() + secondsLeft * 1000)} where id = ${holdId}`;
    const confirm = () => joinRoster({ gameId: game.id, user, holdId, choices: null, name: null });
    const join = () => holdSpot(game.id, guest("nowa"), null);
    const results = await together<object>(game.id, newFirst ? [join, confirm] : [confirm, join], () => beforeRelease(holdId));
    const [confirmed, joined] = newFirst ? [results[1], results[0]] : results;
    return { confirmed, joined, rows: await signupsOf(game.id), payments: await paymentsOf(game.id) };
  }

  test.each([false, true])("czas minął: miejsce dostaje nowa osoba (nowa pierwsza: %s)", async (newFirst) => {
    const { confirmed, joined, rows, payments } = await race(1, untilExpired, newFirst);
    expect(confirmed).toEqual({ refusal: "expired" });
    expect(joined).toHaveProperty("holdId");
    expect(rows).toMatchObject([{ name: "nowa", status: "pending" }]);
    expect(payments).toHaveLength(0);
  });

  test.each([false, true])("czas jeszcze trwa: miejsce zostaje przy osobie z kodem (nowa pierwsza: %s)", async (newFirst) => {
    const { confirmed, joined, rows, payments } = await race(60, async () => {}, newFirst);
    expect(confirmed).toEqual({ joined: true });
    expect(joined).toEqual({ refusal: "full" });
    expect(rows).toMatchObject([{ status: "confirmed" }]);
    expect(payments).toHaveLength(1);
  });

  test("bez ustawiania chwili: 20 razy na granicy czasu miejsce ma zawsze jedna osoba", async () => {
    await Promise.all(
      Array.from({ length: 20 }, async (_, i) => {
        const game = await newGame(1);
        const holdId = await hold(game.id, "ala");
        const user = await newUser("ala@poczta.pl");
        await sql`update signups set expires_at = ${new Date(Date.now() + 150)} where id = ${holdId}`;
        await new Promise((resolve) => setTimeout(resolve, 50 + i * 10));
        const [confirmed, joined] = await Promise.all([
          joinRoster({ gameId: game.id, user, holdId, choices: null, name: null }),
          holdSpot(game.id, guest("nowa"), null),
        ]);
        const rows = await signupsOf(game.id);
        // Bez miejsca mogą zostać obie, gdy nowa zapytała tuż przed upływem czasu, a kod przyszedł tuż po nim.
        expect(rows.length).toBeLessThanOrEqual(1);
        expect("joined" in confirmed && "holdId" in joined).toBe(false);
      }),
    );
  });
});

describe("Zapis na Listę Gry", () => {
  test("WO-15-1, WO-15-8: zalogowany jest od razu na liście, a Wpłata ma Cenę dla posiadaczy karty", async () => {
    const game = await newGame(2);
    const user = await newUser();
    const choices = { paymentMethod: "cash", hasMultisport: true } as const;
    expect(await joinRoster({ gameId: game.id, user, holdId: null, choices, name: "Ala" })).toEqual({ joined: true });
    expect(await signupsOf(game.id)).toMatchObject([
      { player_id: user.id, status: "confirmed", payment_method: "cash", has_multisport: true, name: null, email: null, expires_at: null },
    ]);
    expect(await paymentsOf(game.id)).toMatchObject([{ amount: 1500, status: "to_pay" }]);
    expect(await getOwnStatus(game.id, user.id)).toBe("confirmed");
  });

  test("WO-15-2, WO-15-3: miejsce trzymane 2 minuty, a po kodzie powstają Konto i Wpłata", async () => {
    const game = await newGame(2);
    const holdId = await hold(game.id, "ala");
    const now = new Date();
    const held = await getHold(game.id, holdId, now);
    expect(held).toMatchObject({ name: "ala", email: "ala@poczta.pl" });
    expect(Math.round((held!.expiresAt.getTime() - now.getTime()) / 1000)).toBe(120);
    expect(await paymentsOf(game.id)).toHaveLength(0);

    const user = await newUser("ala@poczta.pl");
    expect(await joinRoster({ gameId: game.id, user, holdId, choices: null, name: null })).toEqual({ joined: true });
    expect(await sql`select name from profiles where id = ${user.id}`).toMatchObject([{ name: "ala" }]);
    expect(await signupsOf(game.id)).toMatchObject([{ id: holdId, status: "confirmed", name: null, email: null }]);
    expect(await paymentsOf(game.id)).toMatchObject([{ amount: 5000, status: "to_pay" }]);
  });

  test("imię z istniejącego Konta wygrywa z wpisanym przy zapisie", async () => {
    const game = await newGame(1);
    const user = await newUser("ala@poczta.pl");
    await sql`insert into profiles (id, name) values (${user.id}, 'Alicja')`;
    await joinRoster({ gameId: game.id, user, holdId: await hold(game.id, "ala"), choices: null, name: null });
    expect(await sql`select name from profiles where id = ${user.id}`).toMatchObject([{ name: "Alicja" }]);
  });

  test("samo id z ciasteczka nie wystarcza: e-mail z sesji musi być ten sam", async () => {
    const game = await newGame(1);
    const holdId = await hold(game.id, "ala");
    const stranger = await newUser("obcy@poczta.pl");
    expect(await joinRoster({ gameId: game.id, user: stranger, holdId, choices: null, name: null })).toEqual({ refusal: "expired" });
    expect(await signupsOf(game.id)).toMatchObject([{ id: holdId, status: "pending" }]);
  });

  test("podwójne kliknięcie zalogowanego: jeden Zapis i jedna Wpłata", async () => {
    const game = await newGame(5);
    const user = await newUser();
    const click = () => joinRoster({ gameId: game.id, user, holdId: null, choices: blik, name: "Ala" });
    const results = await together(game.id, [click, click]);
    expect(results).toContainEqual({ joined: true });
    expect(results).toContainEqual({ refusal: "on_roster" });
    expect(await signupsOf(game.id)).toHaveLength(1);
    expect(await paymentsOf(game.id)).toHaveLength(1);
  });

  test("ponowne „Dalej” z tym samym ciasteczkiem nie zajmuje drugiego miejsca", async () => {
    const game = await newGame(1);
    const holdId = await hold(game.id, "ala");
    expect(await holdSpot(game.id, guest("alicja"), holdId)).toEqual({ holdId });
    expect(await signupsOf(game.id)).toMatchObject([{ id: holdId, name: "alicja" }]);
  });

  test("już zapisany dowiaduje się o tym po kodzie, a trzymane miejsce wraca do puli", async () => {
    const game = await newGame(2);
    const user = await newUser("ala@poczta.pl");
    await joinRoster({ gameId: game.id, user, holdId: null, choices: blik, name: "Ala" });
    const holdId = await hold(game.id, "ala");
    expect(await joinRoster({ gameId: game.id, user, holdId, choices: null, name: null })).toEqual({ refusal: "on_roster" });
    expect(await signupsOf(game.id)).toHaveLength(1);
  });

  test("WO-06-7: usunięty przez Organizatora nie zapisze się, a wypisany tak (decyzja 168)", async () => {
    const game = await newGame(3);
    const user = await newUser();
    const join = () => joinRoster({ gameId: game.id, user, holdId: null, choices: blik, name: "Ala" });
    await join();
    await sql`update signups set status = 'removed' where game_id = ${game.id}`;
    expect(await join()).toEqual({ refusal: "removed" });
    await sql`update signups set status = 'withdrawn', withdrawn_at = now() where game_id = ${game.id}`;
    expect(await join()).toEqual({ joined: true });
    expect(await signupsOf(game.id)).toHaveLength(2);
  });

  test("WO-04-5: Gra odwołana w trakcie zapisu", async () => {
    const game = await newGame(1);
    const holdId = await hold(game.id, "ala");
    await sql`update games set status = 'cancelled' where id = ${game.id}`;
    const user = await newUser("ala@poczta.pl");
    expect(await joinRoster({ gameId: game.id, user, holdId, choices: null, name: null })).toEqual({ refusal: "cancelled" });
    expect(await signupsOf(game.id)).toHaveLength(0);
  });

  test("decyzja 177: Organizator nie zapisuje się na własną Grę", async () => {
    const { id, organizer } = await newGame(5);
    expect(await joinRoster({ gameId: id, user: organizer, holdId: null, choices: blik, name: null })).toEqual({ refusal: "organizer" });
  });

  test("WO-16-6: miejsca, na które czeka Lista rezerwowa, nowa osoba nie dostanie", async () => {
    const game = await newGame(1);
    const player = await newUser();
    await sql`insert into profiles (id, name) values (${player.id}, 'Rezerwowy')`;
    await sql`insert into signups (game_id, player_id, waitlisted_at, payment_method, status)
      values (${game.id}, ${player.id}, now(), 'blik', 'waitlist_confirmed')`;
    expect(await holdSpot(game.id, guest("ala"), null)).toEqual({ refusal: "full" });
  });

  test("„Zmień e-mail” od razu oddaje miejsce", async () => {
    const game = await newGame(1);
    await releaseSpot(game.id, await hold(game.id, "ala"));
    expect(await signupsOf(game.id)).toHaveLength(0);
    expect(await holdSpot(game.id, guest("ola"), null)).toHaveProperty("holdId");
  });
});

// W tym samym pliku co zapis, bo zadanie sprząta wszystkie Gry w bazie, a pliki testów działają równolegle.
describe("Zadanie czasowe: wygasłe Zapisy (ARCH-3)", () => {
  // Bez wygasłych Zapisów z poprzednich testów liczby w wyniku są dokładne.
  beforeEach(() => sql`delete from signups where expires_at <= now()`);

  const minuteAgo = () => new Date(Date.now() - 60_000);
  const expire = (holdId: string) => sql`update signups set expires_at = ${minuteAgo()} where id = ${holdId}`;

  async function gameWithExpiredHold(free = 1) {
    const game = await newGame(free);
    await expire(await hold(game.id, "ala"));
    return game;
  }

  test("WO-15-5, WO-16-5: znikają wygasłe Zapisy z obu list we wszystkich Grach, a reszta zostaje", async () => {
    const first = await newGame(5);
    const validHold = await hold(first.id, "ola");
    const user = await newUser();
    await joinRoster({ gameId: first.id, user, holdId: null, choices: blik, name: "Ela" });
    // Na końcu, bo każdy zapis sam sprząta swoją Grę.
    await expire(await hold(first.id, "ala"));
    const second = await newGame(1);
    await sql`insert into signups (game_id, name, email, expires_at, waitlisted_at, payment_method, status)
      values (${second.id}, 'iga', 'iga@poczta.pl', ${minuteAgo()}, now(), 'blik', 'waitlist_pending')`;

    expect(await cleanUpExpiredGames()).toEqual({ cleaned: 2, failed: 0 });
    expect(await signupsOf(first.id)).toMatchObject([
      { id: validHold, status: "pending" },
      { player_id: user.id, status: "confirmed" },
    ]);
    expect(await paymentsOf(first.id)).toHaveLength(1);
    expect(await signupsOf(second.id)).toHaveLength(0);
    expect(await cleanUpExpiredGames()).toEqual({ cleaned: 0, failed: 0 });
  });

  test("błąd jednej Gry nie zatrzymuje pozostałych, a następne uruchomienie ją nadrabia", async () => {
    const games = [await gameWithExpiredHold(), await gameWithExpiredHold(), await gameWithExpiredHold()];
    const broken = games[1];
    const logs = vi.spyOn(console, "error").mockImplementation(() => {});
    await sql.unsafe(`
      create function test_awaria() returns trigger language plpgsql as $$ begin raise exception 'awaria'; end $$;
      create trigger test_awaria before delete on signups for each row
        when (old.game_id = '${broken.id}') execute function test_awaria();`);
    try {
      expect(await cleanUpExpiredGames()).toEqual({ cleaned: 2, failed: 1 });
      expect(logs).toHaveBeenCalledExactlyOnceWith(expect.any(String), broken.id, "P0001");
    } finally {
      logs.mockRestore();
      await sql.unsafe("drop trigger test_awaria on signups; drop function test_awaria();");
    }
    expect(await Promise.all(games.map(async ({ id }) => (await signupsOf(id)).length))).toEqual([0, 1, 0]);

    expect(await cleanUpExpiredGames()).toEqual({ cleaned: 1, failed: 0 });
    expect(await signupsOf(broken.id)).toHaveLength(0);
  });

  test("dwa uruchomienia naraz: oba kończą się bez błędu", async () => {
    const game = await gameWithExpiredHold();
    const results = await together(game.id, [cleanUpExpiredGames, cleanUpExpiredGames]);
    expect(results).toEqual([{ cleaned: 1, failed: 0 }, { cleaned: 1, failed: 0 }]);
    expect(await signupsOf(game.id)).toHaveLength(0);
  });

  test("sprzątanie w chwili, gdy dwie osoby chcą zwolnione miejsce: dostaje je dokładnie jedna", async () => {
    const game = await gameWithExpiredHold();
    const [, ...results] = await together<object>(game.id, [
      cleanUpExpiredGames,
      () => holdSpot(game.id, guest("ola"), null),
      () => holdSpot(game.id, guest("ela"), null),
    ]);
    expect(results.filter((result) => "holdId" in result)).toHaveLength(1);
    expect(results).toContainEqual({ refusal: "full" });
    expect(await signupsOf(game.id)).toMatchObject([{ status: "pending" }]);
  });

  test("osoba potwierdza kod w chwili sprzątania: ważne miejsce zostaje przy niej", async () => {
    const game = await newGame(1);
    const holdId = await hold(game.id, "ala");
    // Wygasa „druga” osoba, więc zadanie wchodzi do tej Gry.
    await sql`insert into signups (game_id, name, email, expires_at, payment_method, status)
      values (${game.id}, 'ola', 'ola@poczta.pl', ${minuteAgo()}, 'blik', 'pending')`;
    const user = await newUser("ala@poczta.pl");
    const [, confirmed] = await together<object>(game.id, [
      cleanUpExpiredGames,
      () => joinRoster({ gameId: game.id, user, holdId, choices: null, name: null }),
    ]);
    expect(confirmed).toEqual({ joined: true });
    expect(await signupsOf(game.id)).toMatchObject([{ id: holdId, status: "confirmed" }]);
  });
});
