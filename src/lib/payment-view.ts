import type { paymentStatus } from "@/db/schema";
import { formatMoney } from "@/lib/format";
import type { GameState } from "@/lib/game-state";
import type { CurrentPrice } from "@/lib/price";
import type { PaymentMethod } from "@/lib/signup/rules";

// Co zapisany Gracz widzi w bloku „twoja wpłata” (SG-06 – SG-10, SG-14). Tu są same reguły i teksty,
// a wygląd jest w src/components/game/payment-block.tsx.

export type PaymentStatus = (typeof paymentStatus.enumValues)[number];

/** Status Wpłaty innego Gracza: „Do zapłaty” albo „Potwierdzona”, bez szczegółów (uwagi do SG-06). */
export function simplifyStatus(status: PaymentStatus | null): "to_pay" | "confirmed" {
  return status === "confirmed" ? "confirmed" : "to_pay";
}

export type OwnPayment = {
  method: PaymentMethod;
  status: PaymentStatus;
  /** payments.amount: przy opłaconej Wpłacie to kwota zapłacona */
  amount: number;
  price: CurrentPrice;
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
  /** Kwoty z etykietami */
  amounts?: { label: string; amount: number }[];
  /** Kwota do karty z numerem do BLIK-a. Bez niej numeru nie pokazujemy, a serwer go nie wysyła. */
  blik?: { label: string; amount: number };
  /** Drobne zdanie na końcu bloku: jak kwota może się zmienić */
  note?: string;
};

const CHECKING = "Organizator sprawdzi, czy przelew dotarł.";

export function paymentView(payment: OwnPayment, state: GameState, organizerName: string): PaymentView {
  const { method, status, amount, price } = payment;

  if (state === "cancelled") return { text: cancelledText(status, amount, organizerName) };
  // Na Liście Gry ten status nie powinien się zdarzyć: Wpłata wraca po wypisaniu, usunięciu albo odwołaniu Gry.
  if (status === "to_refund") return { text: refundText(amount, organizerName) };

  const isFinal = state !== "planned";
  if (status === "awaiting_confirmation" || status === "confirmed") {
    return isFinal ? settledView(payment) : paidView(payment);
  }

  if (price.current === 0) return { title: "Nie masz nic do zapłaty" };

  if (method === "cash") {
    return {
      title: "Płacisz gotówką na miejscu",
      text: isFinal
        ? "Rozlicz się z Organizatorem na miejscu."
        : `Weź ${formatMoney(price.current)} i rozlicz się z Organizatorem na miejscu.`,
      amounts: isFinal ? [{ label: "ostateczna kwota", amount: price.current }] : undefined,
      note: isFinal ? undefined : priceNote(price),
    };
  }

  const when = isFinal
    ? "Na numer poniżej."
    : canChange(price)
      ? "Najprościej zapłacić na miejscu, gdy kwota jest już ostateczna. Możesz też teraz."
      : "Przed Grą albo na miejscu, na numer poniżej.";
  const send = { look: "current", title: `Wyślij ${formatMoney(price.current)}`, text: when } as const;
  return {
    ...(status === "not_confirmed"
      ? {
          title: "Organizator nie otrzymał przelewu",
          text: "Sprawdź w banku, czy BLIK dotarł. W razie wątpliwości napisz do Organizatora.",
          steps: [send],
        }
      : {
          title: "Wyślij BLIK-a do Organizatora",
          steps: [send, { look: "todo", title: "Potwierdzenie", text: CHECKING }],
        }),
    blik: { label: isFinal ? "ostateczna kwota" : "kwota", amount: price.current },
    note: isFinal ? undefined : priceNote(price),
  };
}

/** Opłacona przed Grą: ile zapłacono. Dopłata albo zwrot pojawią się dopiero od rozpoczęcia (decyzja 178). */
function paidView({ status, amount, price }: OwnPayment): PaymentView {
  const isConfirmed = status === "confirmed";
  return {
    title: isConfirmed ? "Opłacone, do zobaczenia na miejscu" : "Organizator sprawdza wpłatę",
    steps: [
      { look: "done", title: `Zapłacono ${formatMoney(amount)}` },
      isConfirmed
        ? { look: "done", title: "Organizator potwierdził" }
        : { look: "waiting", title: "Potwierdzenie", text: CHECKING },
    ],
    note: canChange(price) ? "Jeśli liczba osób się zmieni, po rozpoczęciu Gry pokażemy tu dopłatę albo zwrot." : undefined,
  };
}

/** Opłacona po rozpoczęciu: dopłata, zwrot albo „Rozliczone” (decyzja 178). */
function settledView({ method, status, amount, price }: OwnPayment): PaymentView {
  const difference = price.current - amount;
  const isConfirmed = status === "confirmed";
  let title = isConfirmed ? "Rozliczone" : "Organizator sprawdza wpłatę";
  if (difference > 0) title = `Dopłać Organizatorowi ${formatMoney(difference)}`;
  if (difference < 0) title = `Organizator odda Ci ${formatMoney(-difference)}`;

  return {
    title,
    text: isConfirmed ? undefined : CHECKING,
    amounts: [
      { label: "zapłacono", amount },
      { label: "ostateczna kwota", amount: price.current },
    ],
    blik: difference > 0 && method === "blik" ? { label: "dopłata", amount: difference } : undefined,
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

const canChange = ({ initial, current, lowest }: CurrentPrice) => lowest < current || current < initial;

/** Tylko zdania prawdziwe w tej chwili: przy komplecie Cena już nie spadnie, a do minimum Graczy nie wzrośnie. */
function priceNote(price: CurrentPrice): string | undefined {
  if (!canChange(price)) return undefined;
  const { initial, current, lowest } = price;
  return [
    "Cena zależy od liczby osób.",
    lowest < current && `Gdy dojdą kolejne, spadnie nawet do ${formatMoney(lowest)}.`,
    current < initial && `Gdy ktoś się wypisze, może wzrosnąć, najwyżej do ${formatMoney(initial)}.`,
  ]
    .filter(Boolean)
    .join(" ");
}

/** Do schowka: numer telefonu jako same cyfry. Innych danych do przelewu nie zmieniamy. */
export function cleanBlikNumber(value: string): string {
  const digits = value.replace(/[\s-]/g, "");
  return /^\d{9}$/.test(digits) ? digits : value;
}

/** Na ekran: „600100200” i „600-100-200” jako „600 100 200” */
export function formatBlikNumber(value: string): string {
  return cleanBlikNumber(value).replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}
