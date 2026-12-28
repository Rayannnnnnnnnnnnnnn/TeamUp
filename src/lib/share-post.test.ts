import { describe, expect, test } from "vitest";
import { sharePost } from "./share-post";

const game = {
  levels: ["BB", "B"], startsAt: new Date("2026-12-15T18:30:00Z"), endsAt: new Date("2026-12-15T20:00:00Z"),
  venue: { name: "Hala Wisła", address: "ul. Reymonta 22" }, venueCost: 40000, maxPlayers: 12, multisportPrice: 3000,
  freeSpots: 3, link: "https://letsteamup.pl/gra/1",
} satisfies Parameters<typeof sharePost>[0];

// Przed „zł” stoi twarda spacja
const lines = (changes: Partial<Parameters<typeof sharePost>[0]> = {}) => sharePost({ ...game, ...changes }).replaceAll("\u00a0", " ").split("\n");

describe("Treść posta", () => {
  test("WO-05-1: poziom, termin, Obiekt sportowy, obie Ceny, wolne miejsca i link", () => {
    expect(lines()).toEqual([
      "B / BB - wtorek 15.12, 19:30–21:00",
      "Hala Wisła, ul. Reymonta 22",
      "Cena: 33,34 zł",
      "Z kartą Multisport: 30,00 zł",
      "Wolne miejsca: 3",
      "Zapisy: https://letsteamup.pl/gra/1",
    ]);
  });

  test("bez nazwy obiektu i bez Ceny z kartą nie ma pustych miejsc", () => {
    expect(lines({ venue: { name: null, address: "ul. Reymonta 22" }, multisportPrice: null }).slice(1, 4)).toEqual([
      "ul. Reymonta 22",
      "Cena: 33,34 zł",
      "Wolne miejsca: 3",
    ]);
  });

  test("0 zł to „za darmo”, a gdy cała Gra jest za darmo, karty nie wspominamy", () => {
    expect(lines({ multisportPrice: 0 })).toContain("Z kartą Multisport: za darmo");
    const free = lines({ venueCost: 0, multisportPrice: 0 });
    expect(free).toContain("Cena: za darmo");
    expect(free.join()).not.toContain("Multisport");
  });

  test("dzień i godzina są w czasie polskim", () => {
    expect(lines({ startsAt: new Date("2026-07-01T22:30:00Z"), endsAt: new Date("2026-07-02T00:00:00Z") })[0]).toBe("B / BB - czwartek 2.07, 00:30–02:00");
  });
});
