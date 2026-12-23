import { describe, expect, test } from "vitest";
import { calculatePrice } from "./price";

describe("Cena dla Gracza", () => {
  test("WO-01-3: 200 zł, limit 12, bez minimum: 16,67 zł", () => {
    expect(calculatePrice({ venueCost: 20000, maxPlayers: 12, minPlayers: null })).toBe(1667);
  });

  test("WO-01-4: 200 zł, limit 12, minimum 8: 25 zł", () => {
    expect(calculatePrice({ venueCost: 20000, maxPlayers: 12, minPlayers: 8 })).toBe(2500);
  });

  test("decyzja 35: zaokrągla w górę także końcówkę poniżej pół grosza", () => {
    // 100 zł / 3 = 33,333… zł
    expect(calculatePrice({ venueCost: 10000, maxPlayers: 3, minPlayers: null })).toBe(3334);
  });
});
