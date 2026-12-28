import "server-only";
import { and, asc, eq, inArray, sql } from "drizzle-orm";
import type { PanelSignup } from "@/lib/organizer-panel";
import { isUuid } from "@/lib/uuid";
import { db } from "./index";
import { games, payments, profiles, signups } from "./schema";

const shown = ["confirmed", "waitlist_confirmed", "withdrawn", "removed"] as const;

/**
 * Zapisy i Wpłaty Gry dla jej Organizatora (WO-28-4, HU-08). null, gdy ta osoba nie organizuje tej Gry.
 *
 * Warunek organizer_id jest w samym zapytaniu, więc obca osoba nie dostanie żadnego wiersza, nawet gdyby strona
 * pomyliła się przy sprawdzaniu. organizerId musi pochodzić ze sprawdzonej sesji.
 * Kolumny są wymienione po kolei: nie ma tu e-maili ani danych osób w trakcie zapisu.
 */
export async function getOrganizerPanel(gameId: string, organizerId: string): Promise<PanelSignup[] | null> {
  if (!isUuid(gameId)) return null;

  const rows = await db
    .select({
      signup: {
        playerId: signups.playerId,
        status: signups.status,
        method: signups.paymentMethod,
        hasMultisport: signups.hasMultisport,
        withdrawnAt: signups.withdrawnAt,
      },
      name: profiles.name,
      payment: { id: payments.id, amount: payments.amount, status: payments.status, previousStatus: payments.previousStatus },
    })
    .from(games)
    // leftJoin: Gra bez Zapisów też ma dać wiersz, bo inaczej wyglądałaby jak cudza.
    .leftJoin(signups, and(eq(signups.gameId, games.id), inArray(signups.status, [...shown])))
    .leftJoin(profiles, eq(profiles.id, signups.playerId))
    .leftJoin(payments, eq(payments.signupId, signups.id))
    .where(and(eq(games.id, gameId), eq(games.organizerId, organizerId)))
    // Wpłata powstaje w chwili wejścia na Listę Gry, a na rezerwie jej nie ma i liczy się kolejność czekania.
    .orderBy(asc(sql`coalesce(${payments.createdAt}, ${signups.waitlistedAt})`), asc(signups.id));

  if (rows.length === 0) return null;
  return rows.flatMap(({ signup, name, payment }) => {
    const status = shown.find((value) => value === signup?.status);
    if (!signup?.playerId || !name || !status) return [];
    return [{ ...signup, playerId: signup.playerId, name, status, withdrawnAt: signup.withdrawnAt ? new Date(signup.withdrawnAt) : null, payment }];
  });
}
