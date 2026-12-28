import { describe, expect, test } from "vitest";
import { cleanBlikNumber, formatBlikNumber, paymentView, simplifyStatus, type OwnPayment } from "./payment-view";

/** Twarde spacje w kwotach zamieniamy na zwykłe, żeby oczekiwane teksty dało się czytać. */
const plain = <T,>(value: T): T => JSON.parse(JSON.stringify(value).replaceAll("\u00a0", " "));
const view = (changes: Partial<OwnPayment> = {}, state: Parameters<typeof paymentView>[1] = "planned") =>
  plain(paymentView({ method: "blik", status: "to_pay", amount: 3334, isFreeGame: false, ...changes }, state, "Rayan"));

describe("Status Wpłaty innych Graczy (SG-06)", () => {
  test.each([
    ["to_pay", "to_pay"],
    ["awaiting_confirmation", "to_pay"],
    ["not_confirmed", "to_pay"],
    ["to_refund", "to_pay"],
    [null, "to_pay"],
    ["confirmed", "confirmed"],
  ] as const)("%s: %s", (status, expected) => {
    expect(simplifyStatus(status, false, false)).toBe(expected);
  });

  test("Wpłata 0 zł: karta Multisport zamiast „Do zapłaty”, a w darmowej Grze nic", () => {
    expect(simplifyStatus("to_pay", true, false)).toBe("multisport");
    expect(simplifyStatus("to_pay", true, true)).toBeNull();
  });
});

describe("Do zapłaty (WO-12-1, WO-13-5)", () => {
  test("BLIK przed Grą: Cena i numer", () => {
    expect(view()).toEqual({
      title: "Wyślij BLIK-a do Organizatora",
      steps: [
        { look: "current", title: "Wyślij 33,34 zł", text: "Przed Grą albo na miejscu, na numer poniżej." },
        { look: "todo", title: "Potwierdzenie", text: "Organizator sprawdzi, czy przelew dotarł." },
      ],
      blikAmount: 3334,
    });
  });

  test.each(["started", "finished"] as const)("BLIK od rozpoczęcia (%s): ta sama Cena i numer", (state) => {
    const result = view({}, state);
    expect(result.steps?.[0]).toEqual({ look: "current", title: "Wyślij 33,34 zł", text: "Na numer poniżej." });
    expect(result.blikAmount).toBe(3334);
  });

  test("Niepotwierdzona: też Cena i numer", () => {
    const result = view({ status: "not_confirmed" });
    expect(result).toMatchObject({ title: "Organizator nie otrzymał przelewu", blikAmount: 3334 });
    expect(result.steps).toHaveLength(1);
  });

  test("WO-12-6: gotówka bez numeru, z rozliczeniem na miejscu", () => {
    const title = "Płacisz gotówką na miejscu";
    expect(view({ method: "cash" })).toEqual({ title, text: "Weź 33,34 zł i rozlicz się z Organizatorem na miejscu." });
    expect(view({ method: "cash" }, "started")).toEqual({ title, text: "Rozlicz się z Organizatorem na miejscu: 33,34 zł." });
  });

  describe.each(["planned", "started", "finished"] as const)("0 zł (%s): sam tytuł, bez kwoty i numeru", (state) => {
    test.each(["blik", "cash"] as const)("WO-15-8, z kartą Multisport (%s)", (method) => {
      expect(view({ method, amount: 0 }, state)).toEqual({ title: "Z kartą Multisport grasz za darmo" });
    });

    test.each(["blik", "cash"] as const)("cała Gra za darmo (%s)", (method) => {
      expect(view({ method, amount: 0, isFreeGame: true }, state)).toEqual({ title: "Ta Gra jest za darmo" });
    });
  });
});

describe("Zapłacona (SG-07, SG-09): bez numeru, dopłat i zwrotów", () => {
  const paid = { look: "done", title: "Zapłacono 33,34 zł" };

  test.each(["planned", "started", "finished"] as const)("Czeka na potwierdzenie (%s)", (state) => {
    expect(view({ status: "awaiting_confirmation" }, state)).toEqual({
      title: "Organizator sprawdza wpłatę",
      steps: [paid, { look: "waiting", title: "Potwierdzenie", text: "Organizator sprawdzi, czy przelew dotarł." }],
    });
  });

  test.each([
    ["planned", "Opłacone, do zobaczenia na miejscu"],
    ["started", "Opłacone"],
    ["finished", "Opłacone"],
  ] as const)("Potwierdzona (%s)", (state, title) => {
    expect(view({ status: "confirmed" }, state)).toEqual({ title, steps: [paid, { look: "done", title: "Organizator potwierdził" }] });
  });
});

test("Do zwrotu po wypisaniu w Okresie zwrotu: ile odda Organizator", () => {
  expect(view({ status: "to_refund" })).toEqual({ text: "Rayan odda Ci 33,34 zł BLIK-iem." });
});

describe("Gra odwołana (SG-14)", () => {
  test.each([
    ["to_pay", "Nic nie płacisz, bo Gra się nie odbędzie."],
    ["not_confirmed", "Organizator nie otrzymał przelewu. Gra się nie odbędzie, więc nie wysyłaj go ponownie."],
    ["awaiting_confirmation", "Organizator sprawdzi, czy przelew dotarł."],
    ["to_refund", "Rayan odda Ci 33,34 zł BLIK-iem."],
    ["confirmed", "Rayan odda Ci 33,34 zł BLIK-iem."],
  ] as const)("%s: jedno zdanie, bez numeru", (status, text) => {
    expect(view({ status }, "cancelled")).toEqual({ text });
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
