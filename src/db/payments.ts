import "server-only";
import { and, eq } from "drizzle-orm";
import { getGameState } from "@/lib/game-state";
import { confirmTarget, undoTarget } from "@/lib/payment-confirm";
import type { PaymentStatus } from "@/lib/payment-view";
import { db } from "./index";
import { games, payments, signups } from "./schema";

// Zmiana statusu Wpłaty przez Organizatora (HU-11). Każda zmiana to jedna transakcja z blokadą wiersza Gry,
// tak jak zapis (signups.ts): dwie zmiany w tej samej Grze wykonują się po kolei.

export type PaymentChange = {
  gameId: string;
  paymentId: string;
  /** Id ze sprawdzonej sesji, nigdy z danych od przeglądarki */
  organizerId: string;
  /** Status, który Organizator widział na ekranie */
  expectedStatus: PaymentStatus;
};

/**
 * not_found: to nie jest Gra tego Organizatora albo Wpłata nie należy do tej Gry (nie mówimy, co z tego).
 * changed: status zmienił się, odkąd Organizator otworzył stronę, albo Gra została odwołana.
 */
export type PaymentChangeResult = { newStatus: PaymentStatus } | { refusal: "not_found" | "changed" };

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

async function lockPayment(tx: Tx, { gameId, paymentId, organizerId }: PaymentChange) {
  const [game] = await tx
    .select({ status: games.status, startsAt: games.startsAt, endsAt: games.endsAt, refundHours: games.refundHours })
    .from(games)
    .where(and(eq(games.id, gameId), eq(games.organizerId, organizerId)))
    .for("update");
  if (!game) return null;

  // Wpłatę czytamy po blokadzie: jeśli na nią czekaliśmy, ktoś mógł ją właśnie zmienić.
  const [payment] = await tx
    .select({
      status: payments.status,
      previousStatus: payments.previousStatus,
      amount: payments.amount,
      method: signups.paymentMethod,
      signupStatus: signups.status,
      withdrawnAt: signups.withdrawnAt,
    })
    .from(payments)
    .innerJoin(signups, eq(signups.id, payments.signupId))
    .where(and(eq(payments.id, paymentId), eq(signups.gameId, gameId)));
  if (!payment) return null;

  const startsAt = new Date(game.startsAt);
  return {
    ...payment,
    withdrawnAt: payment.withdrawnAt ? new Date(payment.withdrawnAt) : null,
    startsAt,
    refundHours: game.refundHours,
    gameState: getGameState({ status: game.status, startsAt, endsAt: new Date(game.endsAt), now: new Date() }),
  };
}

/** Potwierdza Wpłatę i zapamiętuje status sprzed zmiany, żeby można było ją cofnąć. */
export async function confirmPayment(change: PaymentChange): Promise<PaymentChangeResult> {
  return db.transaction(async (tx) => {
    const payment = await lockPayment(tx, change);
    if (!payment) return { refusal: "not_found" };

    const newStatus = confirmTarget(payment);
    if (payment.status !== change.expectedStatus || !newStatus) return { refusal: "changed" };
    await tx.update(payments).set({ status: newStatus, previousStatus: payment.status }).where(eq(payments.id, change.paymentId));
    return { newStatus };
  });
}

/** „Cofnij”: przywraca status sprzed potwierdzenia (WO-11-7). Pamiętamy jeden krok, więc drugi raz się nie cofnie. */
export async function undoConfirmation(change: PaymentChange): Promise<PaymentChangeResult> {
  return db.transaction(async (tx) => {
    const payment = await lockPayment(tx, change);
    if (!payment) return { refusal: "not_found" };

    const newStatus = undoTarget(payment);
    if (payment.status !== change.expectedStatus || !newStatus) return { refusal: "changed" };
    await tx.update(payments).set({ status: newStatus, previousStatus: null }).where(eq(payments.id, change.paymentId));
    return { newStatus };
  });
}
