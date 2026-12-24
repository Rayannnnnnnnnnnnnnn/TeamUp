import { formatDay, formatMoney, formatTime } from "./format";
import type { GameState } from "./game-state";
import { sortLevels, squadNames, type Level, type SquadType } from "./levels";
import { calculatePrice } from "./price";

type LinkPreviewInput = {
  state: GameState;
  startsAt: Date;
  venue: { name: string | null; address: string; city: string };
  levels: Level[];
  squadType: SquadType;
  venueCost: number;
  maxPlayers: number;
  minPlayers: number | null;
};

const titleStart: Record<GameState, string> = {
  planned: "Gra",
  started: "Rozpoczęta Gra",
  finished: "Zakończona Gra",
  cancelled: "Odwołana Gra",
};

/**
 * Tytuł i opis podglądu linku w Messengerze i na Facebooku. Bez liczby wolnych miejsc:
 * Facebook zapamiętuje podgląd, więc szybko byłaby nieaktualna.
 */
export function linkPreview(game: LinkPreviewInput): { title: string; description: string } {
  const { state, startsAt, venue } = game;
  const title = `${titleStart[state]}: ${formatDay(startsAt)}, ${formatTime(startsAt)} · ${venue.name || venue.address}`;

  if (state === "cancelled") return { title, description: "Ta Gra się nie odbędzie. Zapisy są zamknięte." };
  if (state !== "planned") return { title, description: "Zapisy są zamknięte." };

  const description = [
    `Poziom ${sortLevels(game.levels).join(" / ")}`,
    `skład ${squadNames[game.squadType]}`,
    `${formatMoney(calculatePrice(game))} za osobę`,
    `${venue.address}, ${venue.city}`,
  ].join(" · ");
  return { title, description };
}
