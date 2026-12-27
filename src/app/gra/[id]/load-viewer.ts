import "server-only";
import { cookies } from "next/headers";
import { errorCode } from "@/db/error-code";
import { getProfile } from "@/db/profiles";
import { getRosterView } from "@/db/roster";
import { getHold, getOwnStatus } from "@/db/signups";
import { getSessionUser } from "@/lib/auth/session";
import { HOLD_COOKIE } from "./hold-cookie";

/** Kto ogląda Grę i na jakim jest etapie zapisu. "error" przy awarii bazy. */
export async function loadViewer(gameId: string, now: Date) {
  const [user, cookieStore] = await Promise.all([getSessionUser(), cookies()]);
  // Gdy akcja właśnie skasowała ciasteczko, Next w tym samym renderowaniu oddaje je jeszcze z pustą wartością.
  const holdId = cookieStore.get(HOLD_COOKIE)?.value || null;

  try {
    // Niezalogowana osoba bez ciasteczka, czyli większość wejść, nie pyta bazy o nic.
    const [profile, ownStatus, roster, hold] = await Promise.all([
      user && getProfile(user.id),
      user && getOwnStatus(gameId, user.id),
      user && getRosterView(gameId, user.id, now),
      holdId ? getHold(gameId, holdId, now) : null,
    ]);
    return {
      userId: user?.id ?? null,
      kind: !user ? ("guest" as const) : profile ? ("player" as const) : ("nameless" as const),
      ownStatus,
      /** Imiona i dane do przelewu: tylko dla Gracza z Listy Gry, dla pozostałych null */
      roster,
      // Zalogowanej osobie liczy się tylko miejsce trzymane na jej e-mail.
      hold: hold && (!user || user.email.toLowerCase() === hold.email) ? hold : null,
      /** Było trzymane miejsce, ale minął jego czas (SG-05) */
      expired: holdId !== null && hold === null,
    };
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Strona Gry: błąd bazy", errorCode(error));
    return "error";
  }
}
