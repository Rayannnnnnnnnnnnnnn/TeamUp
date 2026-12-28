import { formatShortDate } from "@/lib/format";
import type { PaymentStatus } from "@/lib/payment-view";
import type { PaymentMethod } from "@/lib/signup/rules";

// Wyliczenia do panelu Organizatora (OG-01): sumy, liczniki i grupowanie. Same funkcje, bez bazy i bez wyglądu.

export type PanelPayment = {
  id: string;
  /** payments.amount w groszach (decyzja 179) */
  amount: number;
  status: PaymentStatus;
  previousStatus: PaymentStatus | null;
};

/** Zapis osoby z Kontem. Osób w trakcie zapisu tu nie ma: panel pokazuje tylko ich liczbę. */
export type PanelSignup = {
  /** Do łączenia Zapisów tej samej osoby; nie wysyłamy go do przeglądarki */
  playerId: string;
  name: string;
  status: "confirmed" | "waitlist_confirmed" | "withdrawn" | "removed";
  method: PaymentMethod;
  hasMultisport: boolean;
  withdrawnAt: Date | null;
  /** null na Liście rezerwowej: Wpłata powstaje dopiero po wejściu na Listę Gry */
  payment: PanelPayment | null;
};

export type PaidSignup = PanelSignup & { payment: PanelPayment };

const hasPayment = (signup: PanelSignup): signup is PaidSignup => signup.payment !== null;

export type PaymentSummary = {
  /** Suma potwierdzonych BLIK-ów z Listy Gry i suma wszystkich, w groszach */
  confirmedAmount: number;
  totalAmount: number;
  counts: { confirmed: number; awaiting: number; notConfirmed: number; toPay: number; cash: number };
};

/** Sumy i liczniki Wpłat z Listy Gry (HU-08). Kto gra za darmo (np. z kartą Multisport), nie jest w żadnym liczniku. */
export function summarizePayments(signups: PanelSignup[]): PaymentSummary {
  const roster = signups.filter(hasPayment).filter(({ status, payment }) => status === "confirmed" && payment.amount > 0);
  const blik = roster.filter(({ method }) => method === "blik").map(({ payment }) => payment);
  const count = (status: PaymentStatus) => blik.filter((payment) => payment.status === status).length;

  return {
    confirmedAmount: sum(blik.filter(({ status }) => status === "confirmed")),
    totalAmount: sum(blik),
    counts: {
      confirmed: count("confirmed"),
      awaiting: count("awaiting_confirmation"),
      notConfirmed: count("not_confirmed"),
      toPay: count("to_pay"),
      cash: roster.length - blik.length,
    },
  };
}

const sum = (payments: PanelPayment[]) => payments.reduce((total, { amount }) => total + amount, 0);

export type Refund = {
  name: string;
  amount: number;
  /** Np. „wypisany 14.12”; na Liście Gry „karta Multisport” albo nic */
  note: string | null;
};

/**
 * Komu oddać pieniądze: jeden wpis na osobę, z sumą jej Wpłat „Do zwrotu”. Bierze pod uwagę każdy Zapis,
 * więc zwrot nie zginie, gdy osoba zapisała się ponownie (decyzja 168).
 */
export function listRefunds(signups: PanelSignup[], isOwed = ({ payment }: PaidSignup) => payment.status === "to_refund"): Refund[] {
  const people = new Map<string, Refund>();
  for (const signup of signups.filter(hasPayment).filter(isOwed)) {
    const amount = signup.payment.amount + (people.get(signup.playerId)?.amount ?? 0);
    const note = signup.status === "confirmed" ? (signup.hasMultisport ? "karta Multisport" : null) : departureLabel(signup);
    people.set(signup.playerId, { name: signup.name, amount, note });
  }
  return [...people.values()];
}

/** „wypisany 14.12” albo „usunięty” (daty usunięcia nie ma w bazie) */
export function departureLabel({ status, withdrawnAt }: Pick<PanelSignup, "status" | "withdrawnAt">): string {
  return status === "removed" || withdrawnAt === null ? "usunięty" : `wypisany ${formatShortDate(withdrawnAt)}`;
}

export type Departure = {
  name: string;
  /** Osoba jest znowu na Liście Gry albo na Liście rezerwowej */
  isBack: boolean;
  /** Zapisy, których Wpłaty trzeba widzieć, od najstarszego. Nigdy pusta. */
  signups: PaidSignup[];
};

/** Wpłaty, które coś znaczą także po ponownym zapisie: pieniądze doszły albo mogły dojść */
const lasting: readonly PaymentStatus[] = ["to_refund", "awaiting_confirmation", "confirmed"];

/**
 * Wypisani i usunięci, po jednym wpisie na Gracza (decyzja 168). Z jego dawnych Zapisów zostają te z Wpłatą, która
 * coś znaczy, i zawsze ostatni, chyba że osoba wróciła: wtedy niezapłacony rozlicza się już w nowym Zapisie.
 * Kto wypisał się z Listy rezerwowej, nie miał Wpłaty, więc go tu nie ma. Zapisy muszą przyjść od najstarszego.
 */
export function groupDepartures(signups: PanelSignup[]): Departure[] {
  const isGone = ({ status }: PanelSignup) => status === "withdrawn" || status === "removed";
  const active = new Set(signups.filter((signup) => !isGone(signup)).map(({ playerId }) => playerId));

  const people = new Map<string, PaidSignup[]>();
  for (const signup of signups.filter(isGone).filter(hasPayment)) {
    people.set(signup.playerId, [...(people.get(signup.playerId) ?? []), signup]);
  }

  return [...people].flatMap(([playerId, all]) => {
    const isBack = active.has(playerId);
    const shown = all.filter(({ payment }, i) => lasting.includes(payment.status) || (!isBack && i === all.length - 1));
    return shown.length > 0 ? [{ name: all[0].name, isBack, signups: shown }] : [];
  });
}

export type Settlement = { refunds: Refund[]; noRefund: { name: string; reason: string }[] };

/**
 * Rozliczenie odwołanej Gry (WO-08-4). Potwierdzona Wpłata osoby z Listy Gry jest do oddania, tak samo jak
 * w widoku Gracza. Zostaje tylko u kogoś, kto wypisał się po Okresie zwrotu (decyzja 37).
 */
export function settleCancelled(signups: PanelSignup[]): Settlement {
  const isOwed = ({ status, payment }: PaidSignup) =>
    payment.status === "to_refund" || (payment.status === "confirmed" && status !== "withdrawn");
  const noRefund = signups.filter(hasPayment).flatMap((signup) => {
    if (isOwed(signup)) return [];
    if (signup.status === "confirmed") return [{ name: signup.name, reason: noRefundReason(signup) }];
    return signup.payment.status === "confirmed" ? [{ name: signup.name, reason: "wypisany po Okresie zwrotu" }] : [];
  });
  return { refunds: listRefunds(signups, isOwed), noRefund };
}

function noRefundReason({ method, payment }: PaidSignup): string {
  if (payment.amount === 0) return "za darmo";
  if (method === "cash") return "gotówka na miejscu";
  if (payment.status === "not_confirmed") return "przelew nie doszedł";
  return payment.status === "awaiting_confirmation" ? "czeka na potwierdzenie" : "brak wpłaty";
}
