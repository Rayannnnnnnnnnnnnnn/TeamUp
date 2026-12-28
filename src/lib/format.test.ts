import { describe, expect, test } from "vitest";
import { formatDay, formatForPeople, formatFreeSpots, formatMoney, formatPrice, formatShortDate, formatTime, formatWaitlist } from "./format";

describe("Kwoty", () => {
  test("WO-01-3 i WO-01-4: grosze i twarda spacja przed „zł”", () => {
    expect(formatMoney(1667)).toBe("16,67\u00a0zł");
    expect(formatMoney(2500)).toBe("25,00\u00a0zł");
  });

  test("Cena 0 zł to „za darmo”", () => {
    expect(formatPrice(0)).toBe("za darmo");
    expect(formatPrice(1500)).toBe("15,00\u00a0zł");
  });
});

describe("Termin w czasie polskim", () => {
  test("zima: UTC+1", () => {
    const date = new Date("2026-12-31T18:30:00Z");
    expect(formatDay(date)).toBe("czwartek, 31 grudnia");
    expect(formatTime(date)).toBe("19:30");
  });

  test("lato: UTC+2, a po północy w Polsce jest już następny dzień", () => {
    const date = new Date("2026-07-14T22:05:00Z");
    expect(formatDay(date)).toBe("środa, 15 lipca");
    expect(formatTime(date)).toBe("00:05");
    expect(formatShortDate(date)).toBe("15.07");
  });
});

describe("Liczba wolnych miejsc słowami", () => {
  test.each([
    [0, "Brak wolnych miejsc"],
    [1, "1 wolne miejsce"],
    [2, "2 wolne miejsca"],
    [5, "5 wolnych miejsc"],
    [12, "12 wolnych miejsc"],
    [22, "22 wolne miejsca"],
  ])("%i: %s", (count, text) => {
    expect(formatFreeSpots(count)).toBe(text);
  });
});

describe("Lista rezerwowa słowami", () => {
  test.each([
    [0, "Lista rezerwowa jest pusta"],
    [1, "1 osoba na Liście rezerwowej"],
    [2, "2 osoby na Liście rezerwowej"],
    [5, "5 osób na Liście rezerwowej"],
  ])("%i: %s", (count, text) => {
    expect(formatWaitlist(count)).toBe(text);
  });
});

test.each([
  [1, "dla 1 osoby"],
  [2, "dla 2 osób"],
  [22, "dla 22 osób"],
])("Do oddania, %i: %s", (count, text) => {
  expect(formatForPeople(count)).toBe(text);
});
