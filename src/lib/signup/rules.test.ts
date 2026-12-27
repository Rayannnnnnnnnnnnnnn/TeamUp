import { describe, expect, test } from "vitest";
import { amountToPay, checkSignup } from "./rules";

const ok = {
  state: "planned",
  free: 1,
  cashAllowed: true,
  paymentMethod: "blik",
  hasHold: false,
  ownStatus: null,
  isOrganizer: false,
} as const;

describe("Kto może zapisać się na Listę Gry", () => {
  test("WO-15-1: są wolne miejsca", () => {
    expect(checkSignup(ok)).toBeNull();
  });

  test("brak miejsc: odmowa", () => {
    expect(checkSignup({ ...ok, free: 0 })).toBe("full");
  });

  test("WO-15-3: trzymane miejsce wystarcza, choć wolnych już nie ma", () => {
    expect(checkSignup({ ...ok, free: 0, hasHold: true })).toBeNull();
  });

  test("WO-15-6: gotówka, gdy Organizator ją dopuścił", () => {
    expect(checkSignup({ ...ok, paymentMethod: "cash" })).toBeNull();
  });

  test("WO-15-7: bez zgody Organizatora na gotówkę odmowa, BLIK przechodzi", () => {
    expect(checkSignup({ ...ok, cashAllowed: false, paymentMethod: "cash" })).toBe("cash_not_allowed");
    expect(checkSignup({ ...ok, cashAllowed: false })).toBeNull();
  });

  test("WO-04-5: Gra odwołana w trakcie zapisu, także z trzymanym miejscem", () => {
    expect(checkSignup({ ...ok, hasHold: true, state: "cancelled" })).toBe("cancelled");
  });

  test("Gra rozpoczęta albo zakończona", () => {
    expect(checkSignup({ ...ok, hasHold: true, state: "started" })).toBe("started");
    expect(checkSignup({ ...ok, state: "finished" })).toBe("started");
  });

  test("WO-06-7: usunięty przez Organizatora nie zapisze się ponownie", () => {
    expect(checkSignup({ ...ok, ownStatus: "removed" })).toBe("removed");
  });

  test("decyzja 168: kto już jest na liście, nie dostanie drugiego Zapisu", () => {
    expect(checkSignup({ ...ok, ownStatus: "confirmed" })).toBe("on_roster");
    expect(checkSignup({ ...ok, ownStatus: "waitlist_confirmed" })).toBe("on_waitlist");
  });

  test("decyzja 177: Organizator nie zapisuje się na własną Grę", () => {
    expect(checkSignup({ ...ok, isOrganizer: true })).toBe("organizer");
  });
});

describe("Kwota Wpłaty", () => {
  const game = { venueCost: 20000, maxPlayers: 12, minPlayers: 8, multisportPrice: 1500 };

  test("bez karty: Cena", () => {
    expect(amountToPay(game, false)).toBe(2500);
  });

  test("WO-15-8: z kartą Cena dla posiadaczy karty, także gdy wynosi 0 zł", () => {
    expect(amountToPay(game, true)).toBe(1500);
    expect(amountToPay({ ...game, multisportPrice: 0 }, true)).toBe(0);
  });

  test("karta nic nie zmienia, gdy Gra nie ma Ceny dla jej posiadaczy", () => {
    expect(amountToPay({ ...game, multisportPrice: null }, true)).toBe(2500);
  });
});
