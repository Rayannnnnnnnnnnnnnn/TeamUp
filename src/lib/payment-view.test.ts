import { describe, expect, test } from "vitest";
import { cleanBlikNumber, formatBlikNumber, paymentView, simplifyStatus, type OwnPayment } from "./payment-view";
import { calculateCurrentPrice } from "./price";

const game = { venueCost: 40000, maxPlayers: 12, minPlayers: 8, multisportPrice: null, organizerPlays: false };
const priceFor = (count: number, changes: Partial<Parameters<typeof calculateCurrentPrice>[0]> = {}) =>
  calculateCurrentPrice({ ...game, ...changes }, Array.from({ length: count }, () => ({ hasMultisport: false })), false);

/** Twarde spacje w kwotach zamieniamy na zwykłe, żeby oczekiwane teksty dało się czytać. */
const plain = <T,>(value: T): T => JSON.parse(JSON.stringify(value).replaceAll("\u00a0", " "));
const view = (count: number, changes: Partial<OwnPayment> = {}, state: Parameters<typeof paymentView>[1] = "planned") =>
  plain(paymentView({ method: "blik", status: "to_pay", amount: 5000, price: priceFor(count), ...changes }, state, "Rayan"));

describe("Status Wpłaty innych Graczy (SG-06)", () => {
  test.each([
    ["to_pay", "to_pay"],
    ["awaiting_confirmation", "to_pay"],
    ["not_confirmed", "to_pay"],
    ["to_refund", "to_pay"],
    [null, "to_pay"],
    ["confirmed", "confirmed"],
  ] as const)("%s: %s", (status, expected) => {
    expect(simplifyStatus(status)).toBe(expected);
  });
});

describe("Do zapłaty przed Grą (WO-12-1, WO-13-5)", () => {
  test("wyliczona kwota, a nie zapisana we Wpłacie", () => {
    const result = view(10);
    expect(result.blik).toEqual({ label: "kwota", amount: 4000 });
    expect(result.steps?.[0]).toEqual({
      look: "current",
      title: "Wyślij 40,00 zł",
      text: "Najprościej zapłacić na miejscu, gdy kwota jest już ostateczna. Możesz też teraz.",
    });
  });

  test("między minimum a kompletem: może spaść i wzrosnąć", () => {
    expect(view(10).note).toBe(
      "Cena zależy od liczby osób. Gdy dojdą kolejne, spadnie nawet do 33,34 zł. Gdy ktoś się wypisze, może wzrosnąć, najwyżej do 50,00 zł.",
    );
  });

  test("do minimum: nie wzrośnie", () => {
    expect(view(8).note).toBe("Cena zależy od liczby osób. Gdy dojdą kolejne, spadnie nawet do 33,34 zł.");
  });

  test("przy komplecie: nie spadnie", () => {
    expect(view(12).note).toBe("Cena zależy od liczby osób. Gdy ktoś się wypisze, może wzrosnąć, najwyżej do 50,00 zł.");
  });

  test("bez minimum: kwota jest stała, więc nie ma zdań o zmianie", () => {
    const result = view(9, { price: priceFor(9, { minPlayers: null }) });
    expect(result.note).toBeUndefined();
    expect(result.steps?.[0].text).toBe("Przed Grą albo na miejscu, na numer poniżej.");
  });

  test("Niepotwierdzona: też wyliczona kwota i numer", () => {
    const result = view(10, { status: "not_confirmed" });
    expect(result).toMatchObject({ title: "Organizator nie otrzymał przelewu", blik: { amount: 4000 } });
    expect(result.note).toContain("33,34 zł");
  });

  test("WO-12-6: gotówka bez numeru, z rozliczeniem na miejscu", () => {
    const result = view(10, { method: "cash" });
    expect(result.blik).toBeUndefined();
    expect(result.steps).toBeUndefined();
    expect(result.text).toBe("Weź 40,00 zł i rozlicz się z Organizatorem na miejscu.");
    expect(result.note).toContain("33,34 zł");
  });

  test.each(["blik", "cash"] as const)("0 zł (%s): nie ma czego płacić", (method) => {
    expect(view(10, { method, price: { initial: 0, current: 0, lowest: 0 } })).toEqual({ title: "Nie masz nic do zapłaty" });
  });
});

describe.each(["started", "finished"] as const)("Do zapłaty od rozpoczęcia (%s)", (state) => {
  test("ostateczna kwota, bez zdań o zmianie", () => {
    const result = view(9, {}, state);
    expect(result.blik).toEqual({ label: "ostateczna kwota", amount: 4445 });
    expect(result.note).toBeUndefined();
    expect(JSON.stringify(result)).not.toContain("Najprościej");
  });

  test("gotówka", () => {
    const result = view(9, { method: "cash" }, state);
    expect(result.amounts).toEqual([{ label: "ostateczna kwota", amount: 4445 }]);
    expect(result.blik).toBeUndefined();
    expect(result.note).toBeUndefined();
  });
});

describe("Zapłacona przed Grą", () => {
  test.each(["awaiting_confirmation", "confirmed"] as const)("%s: kwota zapłacona i zapowiedź rozliczenia", (status) => {
    const result = view(10, { status, amount: 4445 });
    expect(result.steps?.[0].title).toBe("Zapłacono 44,45 zł");
    expect(result.note).toBe("Jeśli liczba osób się zmieni, po rozpoczęciu Gry pokażemy tu dopłatę albo zwrot.");
    expect(result.blik).toBeUndefined();
    expect(JSON.stringify(result)).not.toMatch(/Dopłać|odda Ci|Rozliczone/);
  });

  test("bez minimum nic się nie zmieni, więc zapowiedzi nie ma", () => {
    expect(view(9, { status: "confirmed", amount: 3334, price: priceFor(9, { minPlayers: null }) }).note).toBeUndefined();
  });
});

describe("Zapłacono 40,00 zł, Gra rozpoczęta (decyzja 178)", () => {
  const settled = (count: number, changes: Partial<OwnPayment> = {}) =>
    view(count, { status: "confirmed", amount: 4000, ...changes }, "started");

  test("9 osób: dopłata 4,45 zł, z numerem do BLIK-a", () => {
    const result = settled(9);
    expect(result.title).toBe("Dopłać Organizatorowi 4,45 zł");
    expect(result.amounts).toEqual([
      { label: "zapłacono", amount: 4000 },
      { label: "ostateczna kwota", amount: 4445 },
    ]);
    expect(result.blik).toEqual({ label: "dopłata", amount: 445 });
  });

  test("10 osób: rozliczone", () => {
    expect(settled(10)).toMatchObject({ title: "Rozliczone", amounts: [{ amount: 4000 }, { amount: 4000 }] });
  });

  test("12 osób: zwrot 6,66 zł, bez numeru", () => {
    const result = settled(12);
    expect(result.title).toBe("Organizator odda Ci 6,66 zł");
    expect(result.blik).toBeUndefined();
  });

  test("Czeka na potwierdzenie: różnica tak, „Rozliczone” nie", () => {
    const status = "awaiting_confirmation";
    expect(settled(9, { status }).title).toBe("Dopłać Organizatorowi 4,45 zł");
    expect(settled(12, { status }).title).toBe("Organizator odda Ci 6,66 zł");
    expect(settled(10, { status }).title).toBe("Organizator sprawdza wpłatę");
  });
});

describe("Gra odwołana (SG-14)", () => {
  test.each([
    ["to_pay", "Nic nie płacisz, bo Gra się nie odbędzie."],
    ["not_confirmed", "Organizator nie otrzymał przelewu. Gra się nie odbędzie, więc nie wysyłaj go ponownie."],
    ["awaiting_confirmation", "Organizator sprawdzi, czy przelew dotarł."],
    ["to_refund", "Rayan odda Ci 40,00 zł BLIK-iem."],
  ] as const)("%s: jedno zdanie, bez dopłat i bez numeru", (status, text) => {
    expect(view(9, { status, amount: 4000 }, "cancelled")).toEqual({ text });
  });
});

test("Numer do BLIK-a: dziewięć cyfr w trójkach, inne dane bez zmian", () => {
  expect(formatBlikNumber("600100200")).toBe("600 100 200");
  expect(formatBlikNumber("600-100-200")).toBe("600 100 200");
  expect(formatBlikNumber("+48 600 100 200")).toBe("+48 600 100 200");
  expect(formatBlikNumber("PL61 1090 1014")).toBe("PL61 1090 1014");
  expect(cleanBlikNumber("600 100 200")).toBe("600100200");
  expect(cleanBlikNumber("PL61 1090 1014")).toBe("PL61 1090 1014");
});
