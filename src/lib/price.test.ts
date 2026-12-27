import { describe, expect, test } from "vitest";
import { calculateCurrentPrice, calculatePrice, initialPrice } from "./price";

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

describe("Kwota początkowa osoby", () => {
  const game = { venueCost: 20000, maxPlayers: 12, minPlayers: 8, multisportPrice: 1500 };

  test("bez karty: Cena", () => {
    expect(initialPrice(game, false)).toBe(2500);
  });

  test("WO-15-8: z kartą Cena dla posiadaczy karty, także gdy wynosi 0 zł", () => {
    expect(initialPrice(game, true)).toBe(1500);
    expect(initialPrice({ ...game, multisportPrice: 0 }, true)).toBe(0);
  });

  test("karta nic nie zmienia, gdy Gra nie ma Ceny dla jej posiadaczy", () => {
    expect(initialPrice({ ...game, multisportPrice: null }, true)).toBe(2500);
  });
});

describe("WO-13-5, decyzja 178: Cena według liczby grających (koszt 400 zł, minimum 8, limit 12)", () => {
  const game = { venueCost: 40000, maxPlayers: 12, minPlayers: 8, multisportPrice: 3500, organizerPlays: false };
  const people = (count: number, hasMultisport = false) => Array.from({ length: count }, () => ({ hasMultisport }));

  test.each([
    [1, 5000],
    [7, 5000],
    [8, 5000],
    [9, 4445],
    [10, 4000],
    [12, 3334],
  ])("%i osób: %i gr", (count, expected) => {
    expect(calculateCurrentPrice(game, people(count), false).current).toBe(expected);
  });

  test("decyzja 152: 9 Graczy i grający Organizator płacą jak 10 osób", () => {
    expect(calculateCurrentPrice({ ...game, organizerPlays: true }, people(9), false).current).toBe(4000);
  });

  test.each([1, 8, 11, 12])("bez minimum Cena się nie zmienia (%i osób)", (count) => {
    const price = { initial: 3334, current: 3334, lowest: 3334 };
    expect(calculateCurrentPrice({ ...game, minPlayers: null }, people(count), false)).toEqual(price);
  });

  test("decyzja 161: 8 osób bez karty i 2 z kartą za 35 zł płacą proporcjonalnie", () => {
    const players = [...people(8), ...people(2, true)];
    expect(calculateCurrentPrice(game, players, false).current).toBe(4256);
    expect(calculateCurrentPrice(game, players, true).current).toBe(2979);
  });

  test("najniższa kwota: wolne miejsca zajmują osoby bez karty, z miejscem Organizatora", () => {
    expect(calculateCurrentPrice(game, people(8), false).lowest).toBe(3334);
    expect(calculateCurrentPrice({ ...game, organizerPlays: true }, people(9), false).lowest).toBe(3334);
    // 1 osoba z kartą i 11 bez: 3500 × 40000 / 58500
    expect(calculateCurrentPrice(game, people(1, true), true)).toEqual({ initial: 3500, current: 3500, lowest: 2394 });
  });

  test("przy komplecie najniższa kwota to obecna, a nad limitem nie spada niżej", () => {
    expect(calculateCurrentPrice(game, people(12), false)).toEqual({ initial: 5000, current: 3334, lowest: 3334 });
    const over = calculateCurrentPrice(game, people(13), false);
    expect(over.lowest).toBe(over.current);
  });

  test("Wpłaty zawsze pokrywają koszt, gdy jest minimum, a nikt nie płaci więcej niż na początku", () => {
    for (let count = 8; count <= 12; count++) {
      for (let withCard = 0; withCard <= count; withCard++) {
        const players = [...people(count - withCard), ...people(withCard, true)];
        const amounts = players.map(({ hasMultisport }) => calculateCurrentPrice(game, players, hasMultisport));
        const initialSum = amounts.reduce((sum, { initial }) => sum + initial, 0);
        const sum = amounts.reduce((total, { current }) => total + current, 0);
        expect(sum).toBeGreaterThanOrEqual(Math.min(game.venueCost, initialSum));
        // Zaokrąglenie w górę daje najwyżej grosz na osobę.
        expect(sum).toBeLessThan(Math.min(game.venueCost, initialSum) + count);
        for (const { initial, current, lowest } of amounts) {
          expect(current).toBeLessThanOrEqual(initial);
          expect(lowest).toBeLessThanOrEqual(current);
        }
      }
    }
  });

  test("obiekt za darmo: nikt nic nie płaci", () => {
    expect(calculateCurrentPrice({ ...game, venueCost: 0, multisportPrice: null }, people(9), false).current).toBe(0);
  });
});
