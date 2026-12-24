import type { gameStatus } from "@/db/schema";

/** Stan Gry widoczny na stronie. W bazie są tylko „Zaplanowana” i „Odwołana” (decyzja 169). */
export type GameState = "planned" | "started" | "finished" | "cancelled";

type GameStateInput = {
  status: (typeof gameStatus.enumValues)[number];
  startsAt: Date;
  endsAt: Date;
  now: Date;
};

/** „Rozpoczęta” i „zakończona” wynikają z godzin (decyzja 155). Odwołana Gra zostaje odwołana także po terminie. */
export function getGameState({ status, startsAt, endsAt, now }: GameStateInput): GameState {
  if (status === "cancelled") return "cancelled";
  if (now >= endsAt) return "finished";
  if (now >= startsAt) return "started";
  return "planned";
}

/** Dokąd prowadzi zapis: na Listę Gry, na Listę rezerwową albo nigdzie, gdy zapisy są zamknięte. */
export function getSignupTarget(state: GameState, freeSpots: number): "roster" | "waitlist" | null {
  if (state !== "planned") return null;
  return freeSpots > 0 ? "roster" : "waitlist";
}
