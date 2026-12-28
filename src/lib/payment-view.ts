import type { paymentStatus } from "@/db/schema";
import { formatMoney } from "@/lib/format";
import type { GameState } from "@/lib/game-state";
import type { PaymentMethod } from "@/lib/signup/rules";

// Co zapisany Gracz widzi w bloku „twoja wpłata” (SG-06 – SG-10, SG-14). Tu są same reguły i teksty,
// a wygląd jest w src/components/game/payment-block.tsx.

export type PaymentStatus = (typeof paymentStatus.enumValues)[number];

/** Status własnej Wpłaty. free: 0 zł, więc nie ma czego płacić */
export type OwnStatus = PaymentStatus | "free";

/** Co Gracz widzi przy innej osobie. multisport: karta, z którą gra się za darmo; null: nic, bo cała Gra jest za darmo */
export type OtherStatus = "to_pay" | "confirmed" | "multisport" | null;

/** Status Wpłaty innego Gracza, bez szczegółów (uwagi do SG-06). isFree: ta Wpłata to 0 zł */
export function simplifyStatus(status: PaymentStatus | null, isFree: boolean, isFreeGame: boolean): OtherStatus {
  if (isFree) return isFreeGame ? null : "multisport";
  return status === "confirmed" ? "confirmed" : "to_pay";
}

export type OwnPayment = {
  method: PaymentMethod;
  status: PaymentStatus;
  /** payments.amount: Cena Gracza, stała od zapisu (decyzja 179) */
  amount: number;
  /** Cena Gry to 0 zł dla wszystkich, a nie tylko z kartą Multisport */
  isFreeGame: boolean;
};

export type PaymentStep = {
  /** done: zrobione, current: teraz, waiting: czekamy na kogoś, todo: później */
  look: "done" | "current" | "waiting" | "todo";
  title: string;
  text?: string;
};

export type PaymentView = {
  title?: string;
  steps?: PaymentStep[];
  /** Zdania pod tytułem */
  text?: string;
  /** Kwota do karty z numerem do BLIK-a. Bez niej numeru nie pokazujemy, a serwer go nie wysyła. */
  blikAmount?: number;
};

const CHECKING = "Organizator sprawdzi, czy przelew dotarł.";

export function paymentView(payment: OwnPayment, state: GameState, organizerName: string): PaymentView {
  const { method, status, amount, isFreeGame } = payment;

  if (state === "cancelled") return { text: cancelledText(status, amount, organizerName) };
  // Na Liście Gry ten status nie powinien się zdarzyć: Wpłata wraca po wypisaniu, usunięciu albo odwołaniu Gry.
  if (status === "to_refund") return { text: refundText(amount, organizerName) };

  const hasStarted = state !== "planned";
  if (status === "awaiting_confirmation" || status === "confirmed") return paidView(status, amount, hasStarted);

  if (amount === 0) return { title: isFreeGame ? "Ta Gra jest za darmo" : "Z kartą Multisport grasz za darmo" };

  if (method === "cash") {
    return {
      title: "Płacisz gotówką na miejscu",
      text: hasStarted
        ? `Rozlicz się z Organizatorem na miejscu: ${formatMoney(amount)}.`
        : `Weź ${formatMoney(amount)} i rozlicz się z Organizatorem na miejscu.`,
    };
  }

  const send = {
    look: "current",
    title: `Wyślij ${formatMoney(amount)}`,
    text: hasStarted ? "Na numer poniżej." : "Przed Grą albo na miejscu, na numer poniżej.",
  } as const;
  if (status === "not_confirmed") {
    return {
      title: "Organizator nie otrzymał przelewu",
      text: "Sprawdź w banku, czy BLIK dotarł. W razie wątpliwości napisz do Organizatora.",
      steps: [send],
      blikAmount: amount,
    };
  }
  return {
    title: "Wyślij BLIK-a do Organizatora",
    steps: [send, { look: "todo", title: "Potwierdzenie", text: CHECKING }],
    blikAmount: amount,
  };
}

/** Po „BLIK wysłany” i po potwierdzeniu: ile zapłacono. */
function paidView(status: "awaiting_confirmation" | "confirmed", amount: number, hasStarted: boolean): PaymentView {
  const paid = { look: "done", title: `Zapłacono ${formatMoney(amount)}` } as const;
  if (status === "awaiting_confirmation") {
    return {
      title: "Organizator sprawdza wpłatę",
      steps: [paid, { look: "waiting", title: "Potwierdzenie", text: CHECKING }],
    };
  }
  return {
    title: hasStarted ? "Opłacone" : "Opłacone, do zobaczenia na miejscu",
    steps: [paid, { look: "done", title: "Organizator potwierdził" }],
  };
}

function cancelledText(status: PaymentStatus, amount: number, organizerName: string): string {
  switch (status) {
    case "to_pay":
      return "Nic nie płacisz, bo Gra się nie odbędzie.";
    case "not_confirmed":
      return "Organizator nie otrzymał przelewu. Gra się nie odbędzie, więc nie wysyłaj go ponownie.";
    case "awaiting_confirmation":
      return CHECKING;
    case "confirmed":
    case "to_refund":
      return refundText(amount, organizerName);
  }
}

const refundText = (amount: number, organizerName: string) => `${organizerName} odda Ci ${formatMoney(amount)} BLIK-iem.`;

/** Do schowka: numer telefonu jako same cyfry. Innych danych do przelewu nie zmieniamy. */
export function cleanBlikNumber(value: string): string {
  const digits = value.replace(/[\s-]/g, "");
  return /^\d{9}$/.test(digits) ? digits : value;
}

/** Na ekran: „600100200” i „600-100-200” jako „600 100 200” */
export function formatBlikNumber(value: string): string {
  return cleanBlikNumber(value).replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}
