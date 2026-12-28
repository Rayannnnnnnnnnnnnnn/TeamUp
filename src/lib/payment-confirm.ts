import type { signupStatus } from "@/db/schema";
import type { GameState } from "@/lib/game-state";
import type { PaymentStatus } from "@/lib/payment-view";
import type { PaymentMethod } from "@/lib/signup/rules";

// Reguły potwierdzania Wpłaty (HU-11). Pyta o nie i ekran (czy pokazać suwak), i serwer (czy zapisać zmianę),
// więc Organizator nie zobaczy suwaka, który serwer odrzuci.

type SignupStatus = (typeof signupStatus.enumValues)[number];

/** Statusy, z których można potwierdzić Wpłatę i do których można wrócić przez „Cofnij” (decyzje 116, 117) */
const unconfirmed: readonly PaymentStatus[] = ["to_pay", "awaiting_confirmation", "not_confirmed"];

type RefundInput = { withdrawnAt: Date | null; startsAt: Date; refundHours: number };

/** Czy Gracz wypisał się w Okresie zwrotu, czyli najpóźniej refundHours godzin przed Grą. */
export function isWithinRefundPeriod({ withdrawnAt, startsAt, refundHours }: RefundInput): boolean {
  return withdrawnAt !== null && withdrawnAt.getTime() <= startsAt.getTime() - refundHours * 3_600_000;
}

type ConfirmInput = RefundInput & {
  status: PaymentStatus;
  amount: number;
  method: PaymentMethod;
  /** Stan Zapisu, do którego należy Wpłata */
  signupStatus: SignupStatus;
  gameState: GameState;
};

/**
 * Status po potwierdzeniu Wpłaty albo null, gdy nie można jej potwierdzić. Gracz usunięty albo wypisany
 * w Okresie zwrotu ma dostać pieniądze z powrotem, więc jego Wpłata przechodzi od razu do „Do zwrotu”
 * (WO-11-4, decyzja 109). Gotówki się nie potwierdza (decyzja 118).
 */
export function confirmTarget({ status, amount, method, signupStatus, gameState, ...refund }: ConfirmInput): "confirmed" | "to_refund" | null {
  if (method !== "blik" || amount === 0 || gameState === "cancelled" || !unconfirmed.includes(status)) return null;
  if (signupStatus === "removed") return "to_refund";
  return signupStatus === "withdrawn" && isWithinRefundPeriod(refund) ? "to_refund" : "confirmed";
}

type UndoInput = { status: PaymentStatus; previousStatus: PaymentStatus | null; gameState: GameState };

/**
 * Status po „Cofnij” (WO-11-7) albo null, gdy nie ma czego cofać. „Do zwrotu” może powstać na dwa sposoby:
 * - przez potwierdzenie Wpłaty wypisanego albo usuniętego: wtedy previousStatus to status sprzed potwierdzenia,
 * - przez wypisanie, usunięcie albo odwołanie po potwierdzeniu: wtedy previousStatus to „confirmed”.
 * Cofnąć można tylko to pierwsze.
 */
export function undoTarget({ status, previousStatus, gameState }: UndoInput): PaymentStatus | null {
  if (gameState === "cancelled" || (status !== "confirmed" && status !== "to_refund")) return null;
  return previousStatus !== null && unconfirmed.includes(previousStatus) ? previousStatus : null;
}
