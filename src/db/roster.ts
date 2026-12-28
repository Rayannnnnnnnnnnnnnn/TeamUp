import "server-only";
import { and, asc, eq, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { getGameState } from "@/lib/game-state";
import { paymentView, simplifyStatus, type OtherStatus, type OwnStatus, type PaymentView } from "@/lib/payment-view";
import { calculatePrice } from "@/lib/price";
import { isUuid } from "@/lib/uuid";
import { db } from "./index";
import { games, payments, profiles, signups } from "./schema";

export type RosterPlayer = {
  name: string;
  role: "organizer" | "you" | "player";
  /** null: Organizator nie ma Wpłaty (WO-01-11), a w darmowej Grze nie ma jej nikt inny */
  paymentStatus: OwnStatus | OtherStatus;
};

export type RosterView = {
  /** Organizator (gdy gra), a potem Gracze w kolejności wejścia na Listę Gry. Pusta przy odwołanej Grze. */
  players: RosterPlayer[];
  payment: PaymentView & { status: OwnStatus; blikNumber: string | null };
};

/**
 * Imiona z Listy Gry i dane do przelewu dla Gracza z tej listy (WO-26-1, WO-12-1). Jedyne miejsce w kodzie,
 * które czyta blik_number. Cudze imiona czyta jeszcze tylko panel Organizatora (organizer-panel.ts).
 *
 * Zapytanie wychodzi od Zapisu osoby z sesji w stanie confirmed (own). Bez niego nie ma żadnego wiersza
 * i wynikiem jest null: tak samo dla niezapisanego, trzymającego miejsce, rezerwowego, wypisanego
 * i usuniętego (WO-12-2, WO-26-4, WO-26-5).
 *
 * playerId musi pochodzić ze sprawdzonej sesji. Wynik nie zawiera id, e-maili, kwot ani sposobów płatności innych.
 * Kartę Multisport innych pokazuje tylko wtedy, gdy dzięki niej nic nie płacą.
 */
export async function getRosterView(gameId: string, playerId: string, now: Date): Promise<RosterView | null> {
  if (!isUuid(gameId)) return null;

  const own = alias(signups, "own");
  const ownPayment = alias(payments, "own_payment");
  const organizer = alias(profiles, "organizer");
  const rows = await db
    .select({
      game: {
        status: games.status,
        startsAt: games.startsAt,
        endsAt: games.endsAt,
        organizerPlays: games.organizerPlays,
        blikNumber: games.blikNumber,
        venueCost: games.venueCost,
        maxPlayers: games.maxPlayers,
      },
      organizerName: organizer.name,
      own: {
        method: own.paymentMethod,
        status: ownPayment.status,
        amount: ownPayment.amount,
      },
      name: profiles.name,
      paymentStatus: payments.status,
      // Porównuje baza, więc id i kwoty Graczy z niej nie wychodzą.
      isOwn: sql<boolean>`${signups.id} = ${own.id}`,
      isFree: sql<boolean>`coalesce(${payments.amount} = 0, false)`,
    })
    .from(own)
    .innerJoin(ownPayment, eq(ownPayment.signupId, own.id))
    .innerJoin(games, eq(games.id, own.gameId))
    .innerJoin(organizer, eq(organizer.id, games.organizerId))
    .innerJoin(signups, and(eq(signups.gameId, own.gameId), eq(signups.status, "confirmed")))
    .innerJoin(profiles, eq(profiles.id, signups.playerId))
    .leftJoin(payments, eq(payments.signupId, signups.id))
    .where(and(eq(own.gameId, gameId), eq(own.playerId, playerId), eq(own.status, "confirmed")))
    // Wpłata powstaje w chwili wejścia na Listę Gry, także po awansie z rezerwy.
    .orderBy(asc(payments.createdAt), asc(signups.id));

  if (rows.length === 0) return null;
  const { game, organizerName, own: ownSignup } = rows[0];
  const isFreeGame = calculatePrice(game) === 0;
  const status: OwnStatus = ownSignup.amount === 0 ? "free" : ownSignup.status;

  const state = getGameState({ ...game, startsAt: new Date(game.startsAt), endsAt: new Date(game.endsAt), now });
  const view = paymentView({ ...ownSignup, isFreeGame }, state, organizerName);
  const payment = { ...view, status, blikNumber: view.blikAmount === undefined ? null : game.blikNumber };
  if (state === "cancelled") return { players: [], payment };

  const players = rows.map((row): RosterPlayer =>
    row.isOwn
      ? { name: "Ty", role: "you", paymentStatus: status }
      : { name: row.name, role: "player", paymentStatus: simplifyStatus(row.paymentStatus, row.isFree, isFreeGame) },
  );
  if (game.organizerPlays) players.unshift({ name: organizerName, role: "organizer", paymentStatus: null });
  return { players, payment };
}
