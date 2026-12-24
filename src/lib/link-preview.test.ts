import { describe, expect, test } from "vitest";
import { linkPreview } from "./link-preview";

const game = {
  state: "planned",
  startsAt: new Date("2026-12-31T18:30:00Z"),
  venue: { name: "Hala Wisła", address: "ul. Reymonta 22", city: "Kraków" },
  levels: ["BB", "B"],
  squadType: "mixed",
  venueCost: 20000,
  maxPlayers: 12,
  minPlayers: 8,
} satisfies Parameters<typeof linkPreview>[0];

describe("Podgląd linku do Gry (R15)", () => {
  test("zaplanowana Gra: termin i miejsce w tytule, reszta w opisie", () => {
    expect(linkPreview(game)).toEqual({
      title: "Gra: czwartek, 31 grudnia, 19:30 · Hala Wisła",
      description: "Poziom B / BB · skład mieszany · 25,00\u00a0zł za osobę · ul. Reymonta 22, Kraków",
    });
  });

  test("obiekt bez nazwy: w tytule jest adres", () => {
    expect(linkPreview({ ...game, venue: { ...game.venue, name: null } }).title).toBe(
      "Gra: czwartek, 31 grudnia, 19:30 · ul. Reymonta 22",
    );
  });

  test("odwołana Gra: tytuł zaczyna się od „Odwołana”", () => {
    expect(linkPreview({ ...game, state: "cancelled" }).title).toMatch(/^Odwołana Gra: czwartek/);
  });

  test("rozpoczęta i zakończona Gra: opis nie zachęca do zapisu", () => {
    expect(linkPreview({ ...game, state: "started" })).toEqual({
      title: "Rozpoczęta Gra: czwartek, 31 grudnia, 19:30 · Hala Wisła",
      description: "Zapisy są zamknięte.",
    });
    expect(linkPreview({ ...game, state: "finished" })).toEqual({
      title: "Zakończona Gra: czwartek, 31 grudnia, 19:30 · Hala Wisła",
      description: "Zapisy są zamknięte.",
    });
  });
});
