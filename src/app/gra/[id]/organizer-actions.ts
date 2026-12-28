"use server";
// Server Actions panelu Organizatora. Można je wywołać także spoza panelu, więc osobę biorą z sesji, a to,
// czy organizuje tę Grę i czy Wpłata do niej należy, sprawdza baza (src/db/payments.ts).

import { refresh } from "next/cache";
import { errorCode } from "@/db/error-code";
import { getGamePage } from "@/db/game-page";
import { confirmPayment, undoConfirmation, type PaymentChange, type PaymentChangeResult } from "@/db/payments";
import { paymentStatus } from "@/db/schema";
import { getSessionUserId } from "@/lib/auth/session";
import { getGameState } from "@/lib/game-state";
import type { PaymentStatus } from "@/lib/payment-view";
import { isUuid } from "@/lib/uuid";
import { gamePost } from "./game-post";

export type PaymentActionResult = { status: "done"; newStatus: PaymentStatus } | { status: "changed" | "failed" };

/** WO-11-1, WO-11-3 – WO-11-5. expectedStatus: status, który Organizator widział przy suwaku */
export async function confirmPaymentAction(gameId: string, paymentId: string, expectedStatus: PaymentStatus) {
  return changePayment(confirmPayment, gameId, paymentId, expectedStatus);
}

/** WO-11-7: „Cofnij” */
export async function undoPaymentAction(gameId: string, paymentId: string, expectedStatus: PaymentStatus) {
  return changePayment(undoConfirmation, gameId, paymentId, expectedStatus);
}

async function changePayment(
  change: (input: PaymentChange) => Promise<PaymentChangeResult>,
  gameId: string,
  paymentId: string,
  expectedStatus: PaymentStatus,
): Promise<PaymentActionResult> {
  // Typy TypeScript znikają w przeglądarce, więc dane z niej sprawdzamy jeszcze raz.
  if (!isUuid(gameId) || !isUuid(paymentId) || !paymentStatus.enumValues.includes(expectedStatus)) return { status: "failed" };
  const organizerId = await getSessionUserId();
  if (!organizerId) return { status: "failed" };

  try {
    const result = await change({ gameId, paymentId, organizerId, expectedStatus });
    // Strona renderuje się od nowa także po odmowie: Organizator ma zobaczyć prawdziwy status.
    refresh();
    if ("newStatus" in result) return { status: "done", newStatus: result.newStatus };
    return { status: result.refusal === "changed" ? "changed" : "failed" };
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Wpłata: błąd bazy", errorCode(error));
    return { status: "failed" };
  }
}

/** Treść posta z liczbą wolnych miejsc z tej chwili (WO-05-2). null, gdy Gry nie można już udostępnić (WO-04-7). */
export async function getSharePost(gameId: string): Promise<string | null> {
  const organizerId = await getSessionUserId();
  if (!organizerId || !isUuid(gameId)) return null;

  try {
    const game = await getGamePage(gameId);
    const now = new Date();
    if (game?.organizerId !== organizerId) return null;
    if (getGameState({ ...game, now }) !== "planned") {
      refresh();
      return null;
    }
    return gamePost(gameId, game, now);
  } catch (error) {
    console.error("Treść posta: błąd bazy", errorCode(error));
    return null;
  }
}
