import { randomUUID } from "node:crypto";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { afterAll, describe, expect, inject, test, vi } from "vitest";
import type { PaymentStatus } from "@/lib/payment-view";

// Prawdziwy kod z organizer-panel.ts i payments.ts na prawdziwym Postgresie; podmieniony jest tylko adres bazy.
vi.mock("./index", () => ({ db: drizzle(postgres(inject("dbUrl"), { prepare: false, max: 5 })) }));
const { getOrganizerPanel } = await import("./organizer-panel");
const { confirmPayment, undoConfirmation } = await import("./payments");

const sql = postgres(inject("dbUrl"), { max: 3 });
afterAll(() => sql.end());

const HOUR = 3_600_000;
const inHours = (hours: number) => new Date(Date.now() + hours * HOUR);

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
    starts_at: inHours(24), ends_at: inHours(26), max_players: 12, organizer_plays: true, cash_allowed: true,
    refund_hours: 3, blik_number: "600100200", status: "planned", ...changes,
  })} returning id`;
  return { id: game.id as string, organizerId };
}

type Game = Awaited<ReturnType<typeof newGame>>;

/** Dopisuje Zapis z Wpłatą. Kolejność wyznacza kolejność wywołań. */
async function join(game: Game, name: string, status: PaymentStatus = "awaiting_confirmation", signupChanges: Record<string, unknown> = {}) {
  const playerId = await newPlayer(name);
  const [signup] = await sql`insert into signups ${sql({
    game_id: game.id, player_id: playerId, payment_method: "blik", status: "confirmed", ...signupChanges,
  })} returning id`;
  const [payment] = await sql`insert into payments (signup_id, amount, status) values (${signup.id}, 3334, ${status}) returning id`;
  return { playerId, paymentId: payment.id as string };
}

const paymentRow = async (paymentId: string) => {
  const [row] = await sql`select status, previous_status from payments where id = ${paymentId}`;
  return { ...row };
};

const change = (game: Game, paymentId: string, expectedStatus: PaymentStatus = "awaiting_confirmation") => ({
  gameId: game.id, organizerId: game.organizerId, paymentId, expectedStatus,
});

/** Trzyma blokadę Gry, aż wszystkie `actions` na nią czekają, a potem puszcza je naraz. */
async function together<T>(gameId: string, actions: (() => Promise<T>)[]) {
  let running: Promise<T>[] = [];
  await sql.begin(async (tx) => {
    await tx`select id from games where id = ${gameId} for update`;
    running = actions.map((action) => action());
    for (let waiting = 0; waiting < actions.length; ) {
      const [row] = await sql`select count(*)::int as n from pg_stat_activity where wait_event_type = 'Lock'`;
      waiting = row.n;
    }
  });
  return Promise.all(running);
}

describe("Kto odczyta panel (WO-28-4)", () => {
  test("Organizator tej Gry, a Gra bez Zapisów to pusta lista", async () => {
    const game = await newGame();
    expect(await getOrganizerPanel(game.id, game.organizerId)).toEqual([]);
  });

  test("obca osoba, Gracz z Listy Gry i Organizator innej Gry nie dostają nic", async () => {
    const game = await newGame();
    const { playerId } = await join(game, "Kasia");
    const other = await newGame();
    for (const id of [await newPlayer("Obcy"), playerId, other.organizerId]) {
      expect(await getOrganizerPanel(game.id, id)).toBeNull();
    }
    expect(await getOrganizerPanel("zly-adres", game.organizerId)).toBeNull();
  });

  test("bez e-maili i bez osób w trakcie zapisu, a rezerwa w kolejności czekania", async () => {
    const game = await newGame();
    await join(game, "Kasia", "confirmed");
    await join(game, "Michał");
    for (const [name, hours] of [["Nina", -1], ["Wojtek", -2]] as const) {
      await sql`insert into signups (game_id, player_id, payment_method, status, waitlisted_at)
        values (${game.id}, ${await newPlayer(name)}, 'blik', 'waitlist_confirmed', ${inHours(hours)})`;
    }
    await sql`insert into signups (game_id, name, email, expires_at, payment_method, status)
      values (${game.id}, 'Tajna', 'tajna@poczta.pl', ${inHours(1)}, 'blik', 'pending')`;

    const panel = (await getOrganizerPanel(game.id, game.organizerId)) ?? [];
    const names = (status: string) => panel.filter((signup) => signup.status === status).map(({ name }) => name);
    expect(names("confirmed")).toEqual(["Kasia", "Michał"]);
    expect(names("waitlist_confirmed")).toEqual(["Wojtek", "Nina"]);
    expect(JSON.stringify(panel)).not.toMatch(/tajna|@/i);
  });
});

describe("Potwierdzenie Wpłaty (HU-11)", () => {
  test("WO-11-1, WO-11-7: potwierdza, pamięta poprzedni status i cofa dokładnie raz", async () => {
    const game = await newGame();
    const { paymentId } = await join(game, "Michał");
    expect(await confirmPayment(change(game, paymentId))).toEqual({ newStatus: "confirmed" });
    expect(await paymentRow(paymentId)).toEqual({ status: "confirmed", previous_status: "awaiting_confirmation" });

    expect(await undoConfirmation(change(game, paymentId, "confirmed"))).toEqual({ newStatus: "awaiting_confirmation" });
    expect(await paymentRow(paymentId)).toEqual({ status: "awaiting_confirmation", previous_status: null });
    expect(await undoConfirmation(change(game, paymentId, "confirmed"))).toEqual({ refusal: "changed" });
  });

  test("WO-11-4, decyzja 109: wypisany w Okresie zwrotu i usunięty mają „Do zwrotu”, a wypisany po nim „Potwierdzona”", async () => {
    const game = await newGame({ starts_at: inHours(1), ends_at: inHours(3) });
    const inTime = await join(game, "Piotr", "to_pay", { status: "withdrawn", withdrawn_at: inHours(-10) });
    const late = await join(game, "Ela", "to_pay", { status: "withdrawn", withdrawn_at: inHours(-1) });
    const removed = await join(game, "Kuba", "to_pay", { status: "removed" });
    expect(await confirmPayment(change(game, inTime.paymentId, "to_pay"))).toEqual({ newStatus: "to_refund" });
    expect(await confirmPayment(change(game, late.paymentId, "to_pay"))).toEqual({ newStatus: "confirmed" });
    expect(await confirmPayment(change(game, removed.paymentId, "to_pay"))).toEqual({ newStatus: "to_refund" });
    expect(await undoConfirmation(change(game, inTime.paymentId, "to_refund"))).toEqual({ newStatus: "to_pay" });
  });

  test("„Do zwrotu” po wypisaniu z potwierdzoną Wpłatą nie da się cofnąć", async () => {
    const game = await newGame();
    const { paymentId } = await join(game, "Piotr", "to_refund", { status: "withdrawn", withdrawn_at: inHours(-1) });
    await sql`update payments set previous_status = 'confirmed' where id = ${paymentId}`;
    expect(await undoConfirmation(change(game, paymentId, "to_refund"))).toEqual({ refusal: "changed" });
    expect(await paymentRow(paymentId)).toEqual({ status: "to_refund", previous_status: "confirmed" });
  });

  test("WO-11-5: działa po rozpoczęciu Gry, a w odwołanej nie", async () => {
    const started = await newGame({ starts_at: inHours(-1) });
    const cancelled = await newGame({ status: "cancelled" });
    expect(await confirmPayment(change(started, (await join(started, "Zuza")).paymentId))).toEqual({ newStatus: "confirmed" });
    expect(await confirmPayment(change(cancelled, (await join(cancelled, "Zuza")).paymentId))).toEqual({ refusal: "changed" });
  });

  test("decyzja 118: gotówki serwer nie potwierdzi, nawet gdy ktoś ominie ekran", async () => {
    const game = await newGame();
    const { paymentId } = await join(game, "Bartek", "to_pay", { payment_method: "cash" });
    expect(await confirmPayment(change(game, paymentId, "to_pay"))).toEqual({ refusal: "changed" });
  });

  test("obca osoba, sam Gracz i Organizator innej Gry nie potwierdzą ani nie cofną", async () => {
    const game = await newGame();
    const { playerId, paymentId } = await join(game, "Michał");
    const other = await newGame();
    for (const organizerId of [await newPlayer("Obcy"), playerId, other.organizerId]) {
      expect(await confirmPayment({ ...change(game, paymentId), organizerId })).toEqual({ refusal: "not_found" });
    }
    // Własna Gra, ale cudza Wpłata
    expect(await confirmPayment(change(other, paymentId))).toEqual({ refusal: "not_found" });
    expect(await paymentRow(paymentId)).toEqual({ status: "awaiting_confirmation", previous_status: null });

    await confirmPayment(change(game, paymentId));
    expect(await undoConfirmation(change(other, paymentId, "confirmed"))).toEqual({ refusal: "not_found" });
    expect(await paymentRow(paymentId)).toMatchObject({ status: "confirmed" });
  });
});

describe("Dwie zmiany naraz", () => {
  test("dwa potwierdzenia: uda się jedno, a poprzedni status zostaje prawdziwy", async () => {
    const game = await newGame();
    const { paymentId } = await join(game, "Michał");
    const confirm = () => confirmPayment(change(game, paymentId));
    const results = await together(game.id, [confirm, confirm]);
    expect(results).toContainEqual({ newStatus: "confirmed" });
    expect(results).toContainEqual({ refusal: "changed" });
    expect(await paymentRow(paymentId)).toEqual({ status: "confirmed", previous_status: "awaiting_confirmation" });
  });

  test("dwa cofnięcia: uda się jedno", async () => {
    const game = await newGame();
    const { paymentId } = await join(game, "Michał", "not_confirmed");
    await confirmPayment(change(game, paymentId, "not_confirmed"));
    const undo = () => undoConfirmation(change(game, paymentId, "confirmed"));
    const results = await together(game.id, [undo, undo]);
    expect(results).toContainEqual({ newStatus: "not_confirmed" });
    expect(results).toContainEqual({ refusal: "changed" });
    expect(await paymentRow(paymentId)).toEqual({ status: "not_confirmed", previous_status: null });
  });

  test("Gracz wypisuje się, gdy Organizator potwierdza: Wpłata trafia do zwrotu", async () => {
    const game = await newGame();
    const { playerId, paymentId } = await join(game, "Piotr");
    let confirming: ReturnType<typeof confirmPayment> | undefined;
    await sql.begin(async (tx) => {
      await tx`select id from games where id = ${game.id} for update`;
      confirming = confirmPayment(change(game, paymentId));
      await tx`update signups set status = 'withdrawn', withdrawn_at = now() where player_id = ${playerId}`;
    });
    expect(await confirming).toEqual({ newStatus: "to_refund" });
  });
});
