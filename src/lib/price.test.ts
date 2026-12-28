import { describe, expect, test } from "vitest";
import { calculatePrice, playerPrice } from "./price";

describe("Cena dla Gracza", () => {
  test("WO-01-3: 200 zł, limit 12: 16,67 zł", () => {
    expect(calculatePrice({ venueCost: 20000, maxPlayers: 12 })).toBe(1667);
  });

  test("WO-13-5: 400 zł, limit 12: 33,34 zł", () => {
    expect(calculatePrice({ venueCost: 40000, maxPlayers: 12 })).toBe(3334);
  });

  test("decyzja 35: zaokrągla w górę także końcówkę poniżej pół grosza", () => {
    // 100 zł / 3 = 33,333… zł
    expect(calculatePrice({ venueCost: 10000, maxPlayers: 3 })).toBe(3334);
  });

  test("obiekt za darmo: 0 zł", () => {
    expect(calculatePrice({ venueCost: 0, maxPlayers: 12 })).toBe(0);
  });
});

describe("Ile płaci Gracz (400 zł, limit 12, z kartą 35 zł)", () => {
  const game = { venueCost: 40000, maxPlayers: 12, multisportPrice: 3500 };

  test("bez karty: Cena", () => {
    expect(playerPrice(game, false)).toBe(3334);
  });

  test("WO-15-8, WO-13-5: z kartą Cena dla posiadaczy karty, także gdy wynosi 0 zł", () => {
    expect(playerPrice(game, true)).toBe(3500);
    expect(playerPrice({ ...game, multisportPrice: 0 }, true)).toBe(0);
  });

  test("karta nic nie zmienia, gdy Gra nie ma Ceny dla jej posiadaczy", () => {
    expect(playerPrice({ ...game, multisportPrice: null }, true)).toBe(3334);
  });
});
