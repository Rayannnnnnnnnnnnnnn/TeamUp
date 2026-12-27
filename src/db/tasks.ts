import "server-only";
import { lte } from "drizzle-orm";
import { errorCode } from "./error-code";
import { db } from "./index";
import { signups } from "./schema";
import { cleanUpGame } from "./signups";

export type CleanUpResult = { /** Ile Gier posprzątano */ cleaned: number; /** Ile się nie udało */ failed: number };

/**
 * Usuwa wygasłe Zapisy tymczasowe ze wszystkich Gier (WO-15-5, WO-16-5). Każda Gra ma osobną transakcję,
 * więc błąd jednej nie cofa ani nie zatrzymuje reszty; ta Gra wróci przy następnym uruchomieniu.
 * Dwa uruchomienia naraz są bezpieczne: drugie czeka na blokadę Gry i nie ma już czego usuwać.
 */
export async function cleanUpExpiredGames(): Promise<CleanUpResult> {
  // expires_at mają tylko Zapisy tymczasowe: pilnuje tego baza (signups_expires_at_only_temporary).
  const games = await db
    .selectDistinct({ id: signups.gameId })
    .from(signups)
    .where(lte(signups.expiresAt, new Date().toISOString()));

  const result = { cleaned: 0, failed: 0 };
  for (const { id } of games) {
    try {
      await db.transaction((tx) => cleanUpGame(tx, id));
      result.cleaned++;
    } catch (error) {
      result.failed++;
      console.error("Zadania: nie udało się posprzątać Gry", id, errorCode(error));
    }
  }
  return result;
}
