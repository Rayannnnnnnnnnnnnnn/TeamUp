import { describe, expect, test } from "vitest";
import { checkSignup } from "./rules";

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
