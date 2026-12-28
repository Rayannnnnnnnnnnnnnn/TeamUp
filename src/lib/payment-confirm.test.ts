import { describe, expect, test } from "vitest";
import { confirmTarget, undoTarget } from "./payment-confirm";

const startsAt = new Date("2026-12-15T18:30:00Z");
const hoursBefore = (hours: number) => new Date(startsAt.getTime() - hours * 3_600_000);

const payment = {
  status: "awaiting_confirmation", amount: 3334, method: "blik", signupStatus: "confirmed", gameState: "planned",
  withdrawnAt: null, startsAt, refundHours: 3,
} as const;

describe("Potwierdzenie Wpłaty", () => {
  test("WO-11-1: „Czeka na potwierdzenie” przechodzi do „Potwierdzona”", () => {
    expect(confirmTarget(payment)).toBe("confirmed");
  });

  test.each(["to_pay", "not_confirmed"] as const)("WO-11-3: bez „BLIK wysłany” (%s) też można potwierdzić", (status) => {
    expect(confirmTarget({ ...payment, status })).toBe("confirmed");
  });

  test.each(["started", "finished"] as const)("WO-11-5: można potwierdzić, gdy Gra jest %s", (gameState) => {
    expect(confirmTarget({ ...payment, gameState })).toBe("confirmed");
  });

  test("WO-11-4: wypisany w Okresie zwrotu, także w jego ostatniej chwili, ma „Do zwrotu”", () => {
    expect(confirmTarget({ ...payment, signupStatus: "withdrawn", withdrawnAt: hoursBefore(20) })).toBe("to_refund");
    expect(confirmTarget({ ...payment, signupStatus: "withdrawn", withdrawnAt: hoursBefore(3) })).toBe("to_refund");
  });

  test("WO-19-5: wypisany po Okresie zwrotu ma „Potwierdzona”", () => {
    expect(confirmTarget({ ...payment, signupStatus: "withdrawn", withdrawnAt: hoursBefore(2.99) })).toBe("confirmed");
  });

  test("Okres zwrotu 0 h trwa do rozpoczęcia Gry", () => {
    expect(confirmTarget({ ...payment, signupStatus: "withdrawn", withdrawnAt: hoursBefore(0.1), refundHours: 0 })).toBe("to_refund");
  });

  test("decyzja 109: usunięty ma zawsze „Do zwrotu”", () => {
    expect(confirmTarget({ ...payment, signupStatus: "removed", gameState: "started" })).toBe("to_refund");
  });

  test.each([
    ["decyzja 118: gotówka", { method: "cash", status: "to_pay" }],
    ["Gra odwołana", { gameState: "cancelled" }],
    ["już potwierdzona", { status: "confirmed" }],
    ["do zwrotu", { status: "to_refund" }],
    ["za darmo z kartą Multisport", { amount: 0, status: "to_pay" }],
  ] as const)("nie można: %s", (_name, changes) => {
    expect(confirmTarget({ ...payment, ...changes })).toBeNull();
  });
});

describe("WO-11-7: cofnięcie potwierdzenia", () => {
  test.each(["to_pay", "awaiting_confirmation", "not_confirmed"] as const)("wraca do statusu %s", (previousStatus) => {
    expect(undoTarget({ status: "confirmed", previousStatus, gameState: "started" })).toBe(previousStatus);
    expect(undoTarget({ status: "to_refund", previousStatus, gameState: "planned" })).toBe(previousStatus);
  });

  test("„Do zwrotu”, które powstało przez wypisanie po potwierdzeniu, zostaje", () => {
    expect(undoTarget({ status: "to_refund", previousStatus: "confirmed", gameState: "planned" })).toBeNull();
  });

  test.each([
    ["nie wiadomo, do czego wrócić", { previousStatus: null }],
    ["Wpłata nie jest potwierdzona", { status: "awaiting_confirmation" }],
    ["Gra odwołana", { gameState: "cancelled" }],
  ] as const)("nie można: %s", (_name, changes) => {
    expect(undoTarget({ status: "confirmed", previousStatus: "to_pay", gameState: "planned", ...changes })).toBeNull();
  });
});
