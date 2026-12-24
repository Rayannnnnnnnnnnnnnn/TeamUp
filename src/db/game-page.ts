import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "./index";
import { games, profiles, signups, venues } from "./schema";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Dane Strony Gry dla osoby niezapisanej (SG-01). null, gdy id ma zły format albo nie ma takiej Gry.
 *
 * Kolumny są wymienione po kolei, żeby nic nie wyszło z bazy przypadkiem: nie ma tu blik_number
 * (WO-12-2), a z Zapisów są tylko dane do policzenia miejsc, bez imion i e-maili (WO-05-6).
 */
export async function getGamePage(id: string) {
  // Na tekst, który nie jest uuid, Postgres odpowiedziałby błędem.
  if (!UUID.test(id)) return null;

  const [gameRows, signupRows] = await Promise.all([
    db
      .select({
        status: games.status,
        cancelReason: games.cancelReason,
        startsAt: games.startsAt,
        endsAt: games.endsAt,
        levels: games.levels,
        squadType: games.squadType,
        venueCost: games.venueCost,
        maxPlayers: games.maxPlayers,
        minPlayers: games.minPlayers,
        multisportPrice: games.multisportPrice,
        organizerPlays: games.organizerPlays,
        cashAllowed: games.cashAllowed,
        refundHours: games.refundHours,
        entrance: games.entrance,
        parking: games.parking,
        directions: games.directions,
        courtSector: games.courtSector,
        description: games.description,
        organizerName: profiles.name,
        venue: { name: venues.name, address: venues.address, city: venues.city },
      })
      .from(games)
      .innerJoin(venues, eq(venues.id, games.venueId))
      .innerJoin(profiles, eq(profiles.id, games.organizerId))
      .where(eq(games.id, id)),
    db
      .select({ status: signups.status, expiresAt: signups.expiresAt })
      .from(signups)
      .where(and(eq(signups.gameId, id), inArray(signups.status, ["pending", "confirmed", "waitlist_pending", "waitlist_confirmed"]))),
  ]);

  const game = gameRows[0];
  if (!game) return null;

  // Baza zwraca daty jako tekst; dalej w kodzie używamy Date.
  return {
    ...game,
    startsAt: new Date(game.startsAt),
    endsAt: new Date(game.endsAt),
    signups: signupRows.map(({ status, expiresAt }) => ({ status, expiresAt: expiresAt ? new Date(expiresAt) : null })),
  };
}

export type GamePageData = NonNullable<Awaited<ReturnType<typeof getGamePage>>>;
