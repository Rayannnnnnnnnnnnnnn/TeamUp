import { describe, expect, test } from "vitest";
import { groupDepartures, listRefunds, settleCancelled, summarizePayments, type PanelSignup } from "./organizer-panel";
import type { PaymentStatus } from "./payment-view";

let id = 0;
type Changes = Partial<Omit<PanelSignup, "payment">> & { amount?: number };

function signup(name: string, status: PaymentStatus | null, { amount = 3334, ...changes }: Changes = {}): PanelSignup {
  return {
    playerId: name, name, status: "confirmed", method: "blik", hasMultisport: false, withdrawnAt: null,
    payment: status && { id: String(++id), amount, status, previousStatus: null },
    ...changes,
  };
}
const withdrawn = { status: "withdrawn", withdrawnAt: new Date("2026-12-14T10:00:00Z") } as const;
const multisport = { hasMultisport: true, amount: 3000 };

// Lista Gry ze wzoru panel-organizatora_14 (Organizator, który gra, nie ma Zapisu)
const roster = [
  signup("Kasia", "confirmed"),
  signup("Michał", "awaiting_confirmation"),
  signup("Ola", "confirmed", multisport),
  signup("Bartek", "to_pay", { method: "cash" }),
  signup("Zuza", "awaiting_confirmation"),
  signup("Tomek", "not_confirmed"),
  signup("Ania", "confirmed"),
  ...["Marek", "Iga", "Kamil", "Lena"].map((name) => signup(name, "to_pay")),
];

describe("HU-08: sumy i liczniki", () => {
  test("liczby ze wzoru _14: 96,68 zł z 330,06 zł, gotówka osobno", () => {
    expect(summarizePayments(roster)).toEqual({
      confirmedAmount: 9668,
      totalAmount: 33006,
      counts: { confirmed: 3, awaiting: 2, notConfirmed: 1, toPay: 4, cash: 1 },
    });
  });

  test("rezerwa, wypisani, usunięci i grający za darmo nie zmieniają sum ani liczników", () => {
    const others = [
      signup("Wojtek", null, { status: "waitlist_confirmed" }),
      signup("Piotr", "to_refund", withdrawn),
      signup("Kuba", "confirmed", { status: "removed" }),
      signup("Ela", "to_pay", { hasMultisport: true, amount: 0 }),
    ];
    expect(summarizePayments([...roster, ...others])).toEqual(summarizePayments(roster));
  });
});

describe("Do zwrotu", () => {
  test("WO-08-3: wypisany z Wpłatą „Do zwrotu”", () => {
    expect(listRefunds([...roster, signup("Piotr", "to_refund", withdrawn)])).toEqual([
      { name: "Piotr", amount: 3334, note: "wypisany 14.12" },
    ]);
  });

  test("decyzja 168: kwota nie ginie, gdy osoba zapisała się ponownie, a kilka zwrotów się sumuje", () => {
    const signups = [
      signup("Piotr", "to_refund", withdrawn),
      signup("Piotr", "to_refund", { ...withdrawn, ...multisport }),
      signup("Piotr", "to_pay"),
    ];
    expect(listRefunds(signups)).toMatchObject([{ name: "Piotr", amount: 6334 }]);
  });
});

describe("Wypisani i usunięci", () => {
  const statuses = (signups: PanelSignup[]) =>
    groupDepartures(signups).map(({ name, isBack, signups }) => ({ name, isBack, statuses: signups.map(({ payment }) => payment.status) }));

  test("decyzja 168: wiele wypisań to jeden wpis z ostatnim Zapisem i Wpłatami, które coś znaczą", () => {
    const signups = [
      signup("Piotr", "to_pay", withdrawn),
      signup("Piotr", "to_refund", withdrawn),
      signup("Piotr", "to_pay", withdrawn),
      signup("Kuba", "to_pay", { status: "removed" }),
    ];
    expect(statuses(signups)).toEqual([
      { name: "Piotr", isBack: false, statuses: ["to_refund", "to_pay"] },
      { name: "Kuba", isBack: false, statuses: ["to_pay"] },
    ]);
  });

  test("osoba, która wróciła, zostaje tylko z Wpłatami do rozliczenia", () => {
    const back = [
      signup("Piotr", "to_refund", withdrawn),
      signup("Piotr", "awaiting_confirmation", withdrawn),
      signup("Piotr", "not_confirmed", withdrawn),
      signup("Piotr", "to_pay"),
      signup("Ela", "to_pay", withdrawn),
      signup("Ela", null, { status: "waitlist_confirmed" }),
    ];
    expect(statuses(back)).toEqual([{ name: "Piotr", isBack: true, statuses: ["to_refund", "awaiting_confirmation"] }]);
  });

  test("dwie osoby o tym samym imieniu to dwa wpisy", () => {
    const signups = ["a", "b"].map((playerId) => signup("Kasia", "to_pay", { ...withdrawn, playerId }));
    expect(statuses(signups)).toHaveLength(2);
  });

  test("wypisany z Listy rezerwowej nie miał Wpłaty, więc go nie ma", () => {
    expect(groupDepartures([signup("Nina", null, withdrawn)])).toEqual([]);
  });
});

describe("WO-08-4: Gra odwołana", () => {
  test("liczby ze wzoru _09: 163,36 zł dla 5 osób, a reszta bez zwrotu", () => {
    const { refunds, noRefund } = settleCancelled([
      signup("Kasia", "to_refund"),
      signup("Michał", "to_refund"),
      signup("Ola", "to_refund", multisport),
      signup("Ania", "to_refund"),
      signup("Piotr", "to_refund", withdrawn),
      signup("Bartek", "to_pay", { method: "cash" }),
      signup("Zuza", "not_confirmed"),
      signup("Kuba", "to_pay", { status: "removed" }),
    ]);
    expect(refunds).toHaveLength(5);
    expect(refunds.reduce((total, { amount }) => total + amount, 0)).toBe(16336);
    expect(refunds[2].note).toBe("karta Multisport");
    expect(noRefund).toEqual([
      { name: "Bartek", reason: "gotówka na miejscu" },
      { name: "Zuza", reason: "przelew nie doszedł" },
    ]);
  });

  test("„Potwierdzona” z Listy Gry jest do oddania, a wypisanego po Okresie zwrotu nie (decyzja 37)", () => {
    const { refunds, noRefund } = settleCancelled([signup("Kasia", "confirmed"), signup("Ela", "confirmed", withdrawn)]);
    expect(refunds.map(({ name }) => name)).toEqual(["Kasia"]);
    expect(noRefund).toEqual([{ name: "Ela", reason: "wypisany po Okresie zwrotu" }]);
  });
});
