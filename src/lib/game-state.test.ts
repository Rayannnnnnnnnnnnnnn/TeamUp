import { describe, expect, test } from "vitest";
import { getGameState, getSignupTarget } from "./game-state";

const startsAt = new Date("2026-12-31T18:30:00Z");
const endsAt = new Date("2026-12-31T20:00:00Z");
const game = { status: "planned", startsAt, endsAt } as const;

describe("Stan Gry (decyzje 155 i 169)", () => {
  test("przed godziną rozpoczęcia: zaplanowana", () => {
    expect(getGameState({ ...game, now: new Date("2026-12-31T18:29:59Z") })).toBe("planned");
  });

  test("od godziny rozpoczęcia: rozpoczęta", () => {
    expect(getGameState({ ...game, now: startsAt })).toBe("started");
    expect(getGameState({ ...game, now: new Date("2026-12-31T19:59:59Z") })).toBe("started");
  });

  test("od godziny zakończenia: zakończona", () => {
    expect(getGameState({ ...game, now: endsAt })).toBe("finished");
  });

  test("odwołana Gra zostaje odwołana także po swoim terminie", () => {
    expect(getGameState({ ...game, status: "cancelled", now: new Date("2026-12-31T12:00:00Z") })).toBe("cancelled");
    expect(getGameState({ ...game, status: "cancelled", now: endsAt })).toBe("cancelled");
  });
});

describe("Możliwość zapisu", () => {
  test("WO-05-4: są wolne miejsca, więc zapis na Listę Gry", () => {
    expect(getSignupTarget("planned", 1)).toBe("roster");
  });

  test("HU-16: brak wolnych miejsc, więc zapis na Listę rezerwową", () => {
    expect(getSignupTarget("planned", 0)).toBe("waitlist");
  });

  test("WO-04-6: na odwołaną Grę nie można się zapisać", () => {
    expect(getSignupTarget("cancelled", 5)).toBeNull();
  });

  test("SG-15: na rozpoczętą i zakończoną Grę nie można się zapisać", () => {
    expect(getSignupTarget("started", 5)).toBeNull();
    expect(getSignupTarget("finished", 0)).toBeNull();
  });
});
