import type { paymentMethod, signupStatus } from "@/db/schema";
import type { GameState } from "@/lib/game-state";
import { calculatePrice } from "@/lib/price";

/** Tyle trzymamy miejsce, zanim osoba wpisze kod z e-maila (WO-15-5). */
export const HOLD_SECONDS = 120;

export type PaymentMethod = (typeof paymentMethod.enumValues)[number];
export type SignupStatus = (typeof signupStatus.enumValues)[number];

/** Dlaczego serwer nie zapisał osoby na Listę Gry */
export type Refusal =
  | "not_found"
  | "cancelled"
  | "started"
  | "organizer"
  | "on_roster"
  | "on_waitlist"
  | "removed"
  | "cash_not_allowed"
  | "full"
  | "expired";

type SignupCheck = {
  state: GameState;
  /** Miejsca dla nowych osób z countSpots */
  free: number;
  cashAllowed: boolean;
  paymentMethod: PaymentMethod;
  /** Osoba ma już trzymane miejsce w tej Grze, więc wolnego nie potrzebuje */
  hasHold: boolean;
  /** Obecny Zapis tej osoby na tę Grę; null, gdy go nie ma albo gdy nie wiemy, kto to (niezalogowana) */
  ownStatus: SignupStatus | null;
  isOrganizer: boolean;
};

/** Czy osoba może trafić na Listę Gry. null = może. Sprawdza to serwer w transakcji z blokadą Gry. */
export function checkSignup(check: SignupCheck): Refusal | null {
  if (check.ownStatus === "removed") return "removed";
  if (check.ownStatus === "confirmed") return "on_roster";
  if (check.ownStatus === "waitlist_confirmed") return "on_waitlist";

  if (check.state === "cancelled") return "cancelled";
  if (check.state !== "planned") return "started";

  if (check.isOrganizer) return "organizer";
  if (check.paymentMethod === "cash" && !check.cashAllowed) return "cash_not_allowed";
  if (!check.hasHold && check.free === 0) return "full";
  return null;
}

type AmountInput = Parameters<typeof calculatePrice>[0] & { multisportPrice: number | null };

/** Kwota Wpłaty w groszach. Cena dla posiadaczy karty działa tylko, gdy Organizator ją podał (WO-15-8). */
export function amountToPay(game: AmountInput, hasMultisport: boolean): number {
  return hasMultisport && game.multisportPrice !== null ? game.multisportPrice : calculatePrice(game);
}
