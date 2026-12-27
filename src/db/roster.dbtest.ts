import { randomUUID } from "node:crypto";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { afterAll, describe, expect, inject, test, vi } from "vitest";

// Prawdziwy kod z roster.ts na prawdziwym Postgresie; podmieniony jest tylko adres bazy.
vi.mock("./index", () => ({ db: drizzle(postgres(inject("dbUrl"), { prepare: false, max: 5 })) }));
const { getRosterView } = await import("./roster");

const sql = postgres(inject("dbUrl"), { max: 3 });
afterAll(() => sql.end());

const BLIK = "600100200";
const HOUR = 3_600_000;

async function newPlayer(name: string) {
  const id = randomUUID();
  await sql`insert into auth.users (id) values (${id})`;
  await sql`insert into profiles (id, name) values (${id}, ${name})`;
  return id;
}

async function newGame(changes: Record<string, unknown> = {}) {
  const organizerId = await newPlayer("Rayan");
  const [venue] = await sql`insert into venues (address, city) values ('ul. Testowa 1', 'Kraków') returning id`;
  const [game] = await sql`insert into games ${sql({
    organizer_id: organizerId, venue_id: venue.id, levels: "{B}", squad_type: "mixed", venue_cost: 40000,
    starts_at: new Date(Date.now() + 24 * HOUR), ends_at: new Date(Date.now() + 26 * HOUR),
    max_players: 12, min_players: 8, multisport_price: 3500, organizer_plays: true, cash_allowed: true,
    blik_number: BLIK, status: "planned", ...changes,
  })} returning id`;
  return { id: game.id as string, organizerId };
}

type Payment = { status?: string; amount?: number; method?: string; hasMultisport?: boolean };

/** Dopisuje Gracza z Listy Gry razem z Wpłatą. Kolejność na liście wyznacza kolejność wywołań. */
async function join(gameId: string, name: string, { status = "to_pay", amount = 5000, method = "blik", hasMultisport = false }: Payment = {}) {
  const playerId = await newPlayer(name);
  const [signup] = await sql`insert into signups ${sql({
    game_id: gameId, player_id: playerId, payment_method: method, has_multisport: hasMultisport, status: "confirmed",
  })} returning id`;
  await sql`insert into payments (signup_id, amount, status) values (${signup.id}, ${amount}, ${status})`;
  return { playerId, signupId: signup.id as string };
}

/** Osoba w trakcie zapisu: bez Konta, z imieniem i e-mailem w Zapisie */
const holdSpot = (gameId: string, name: string, status = "pending") =>
  sql`insert into signups (game_id, name, email, expires_at, waitlisted_at, payment_method, status)
    values (${gameId}, ${name}, ${`${name}@poczta.pl`}, ${new Date(Date.now() + HOUR)}, now(), 'blik', ${status})`;

const see = (gameId: string, playerId: string) => getRosterView(gameId, playerId, new Date());

describe("Kto dostaje imiona i numer do BLIK-a", () => {
  test("WO-26-1, WO-12-1, WO-01-11: Gracz z Listy Gry; Organizator pierwszy i bez statusu Wpłaty", async () => {
    const game = await newGame();
    await join(game.id, "Kasia", { status: "confirmed" });
    const me = await join(game.id, "Ola");
    await join(game.id, "Michał", { status: "awaiting_confirmation" });
    const view = await see(game.id, me.playerId);
    expect(view?.players).toEqual([
      { name: "Rayan", role: "organizer", paymentStatus: null },
      { name: "Kasia", role: "player", paymentStatus: "confirmed" },
      { name: "Ty", role: "you", paymentStatus: "to_pay" },
      { name: "Michał", role: "player", paymentStatus: "to_pay" },
    ]);
    expect(view?.payment).toMatchObject({ status: "to_pay", blikNumber: BLIK, blik: { amount: 5000 } });
  });

  test("Organizatora, który nie gra, nie ma na liście", async () => {
    const game = await newGame({ organizer_plays: false });
    const me = await join(game.id, "Ola");
    expect((await see(game.id, me.playerId))?.players).toEqual([{ name: "Ty", role: "you", paymentStatus: "to_pay" }]);
  });

  test("WO-05-6, WO-12-2: niezapisany, Organizator i Gracz z innej Gry nie dostają nic", async () => {
    const game = await newGame();
    await join(game.id, "Kasia");
    const elsewhere = await join((await newGame()).id, "Ola");
    expect(await see(game.id, await newPlayer("Obcy"))).toBeNull();
    expect(await see(game.id, game.organizerId)).toBeNull();
    expect(await see(game.id, elsewhere.playerId)).toBeNull();
    expect(await see("zly-adres", elsewhere.playerId)).toBeNull();
  });

  test.each([
    ["WO-26-4: trzymający miejsce", { status: "pending", expires_at: new Date(Date.now() + HOUR) }],
    ["w trakcie zapisu na rezerwę", { status: "waitlist_pending", expires_at: new Date(Date.now() + HOUR), waitlisted_at: new Date() }],
    ["WO-26-2, WO-12-2: z Listy rezerwowej", { status: "waitlist_confirmed", waitlisted_at: new Date() }],
    ["WO-26-5: wypisany", { status: "withdrawn", withdrawn_at: new Date() }],
    ["WO-26-5: usunięty", { status: "removed" }],
  ])("%s nie dostaje nic, nawet z istniejącą Wpłatą", async (_name, changes) => {
    const game = await newGame();
    await join(game.id, "Kasia");
    const me = await join(game.id, "Ola");
    expect(await see(game.id, me.playerId)).not.toBeNull();
    await sql`update signups set ${sql(changes)} where id = ${me.signupId}`;
    expect(await see(game.id, me.playerId)).toBeNull();
  });
});

describe("Czego nie ma w wyniku", () => {
  test("id, e-maili, cudzych kwot, sposobów płatności i osób spoza Listy Gry", async () => {
    const game = await newGame();
    const other = await join(game.id, "Kasia", { method: "cash", amount: 4321, hasMultisport: true });
    const me = await join(game.id, "Ola");
    const removed = await join(game.id, "Usunięta");
    await sql`update signups set status = 'removed' where id = ${removed.signupId}`;
    await holdSpot(game.id, "Tymczasowa");
    await holdSpot(game.id, "Rezerwowa", "waitlist_pending");

    const view = await see(game.id, me.playerId);
    expect(view?.players).toHaveLength(3);
    const sent = JSON.stringify(view);
    for (const secret of [
      other.playerId, other.signupId, me.playerId, me.signupId, game.organizerId, game.id,
      "@", "4321", "cash", "ultisport", "Ola", "Usunięta", "Tymczasowa", "Rezerwowa",
    ]) {
      expect(sent).not.toContain(secret);
    }
  });

  test("WO-12-6: numeru przy gotówce, po zapłaceniu i w odwołanej Grze", async () => {
    const game = await newGame();
    const cash = await join(game.id, "Ola", { method: "cash" });
    const paid = await join(game.id, "Ela", { status: "confirmed" });
    expect(JSON.stringify(await see(game.id, cash.playerId))).not.toContain(BLIK);
    expect(JSON.stringify(await see(game.id, paid.playerId))).not.toContain(BLIK);

    const blik = await join(game.id, "Iga");
    await sql`update games set status = 'cancelled' where id = ${game.id}`;
    const cancelled = await see(game.id, blik.playerId);
    expect(cancelled?.players).toEqual([]);
    expect(JSON.stringify(cancelled)).not.toContain(BLIK);
  });
});

describe("WO-13-5, decyzja 178: kwota według liczby grających", () => {
  const started = { starts_at: new Date(Date.now() - HOUR), ends_at: new Date(Date.now() + HOUR) };

  async function gameFor(people: number, changes: Record<string, unknown>, payment: Payment) {
    const game = await newGame(changes);
    const me = await join(game.id, "Ola", payment);
    // Organizator gra i jest jedną z osób.
    for (let i = 2; i < people; i++) await join(game.id, `Gracz ${i}`);
    return { ...game, me: me.playerId };
  }

  test("liczą się Zapisy confirmed i Organizator, a osoby w trakcie zapisu i z rezerwy nie", async () => {
    const game = await gameFor(10, {}, {});
    await holdSpot(game.id, "Tymczasowa");
    await holdSpot(game.id, "Rezerwowa", "waitlist_pending");
    expect((await see(game.id, game.me))?.payment.blik).toEqual({ label: "kwota", amount: 4000 });
  });

  test("karta Multisport innych osób zmienia kwotę", async () => {
    const game = await newGame({ organizer_plays: false });
    const me = await join(game.id, "Ola");
    for (let i = 0; i < 7; i++) await join(game.id, `Gracz ${i}`);
    const withCard = await join(game.id, "Ela", { hasMultisport: true });
    await join(game.id, "Iga", { hasMultisport: true });
    expect((await see(game.id, me.playerId))?.payment.blik?.amount).toBe(4256);
    expect((await see(game.id, withCard.playerId))?.payment.blik?.amount).toBe(2979);
  });

  test.each([
    [9, "Dopłać Organizatorowi 4,45", BLIK],
    [10, "Rozliczone", null],
    [12, "Organizator odda Ci 6,66", null],
  ])("zapłacono 40,00 zł, gra %i osób: %s", async (people, title, blikNumber) => {
    const game = await gameFor(people, started, { status: "confirmed", amount: 4000 });
    const payment = (await see(game.id, game.me))?.payment;
    expect(payment?.title).toContain(title);
    expect(payment).toMatchObject({ status: "confirmed", blikNumber });
  });
});
