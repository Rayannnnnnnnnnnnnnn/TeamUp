import type { GamePageData } from "@/db/game-page";
import { sharePost } from "@/lib/share-post";
import { gameUrl } from "@/lib/site-url";
import { countSpots } from "@/lib/spots";

/** Treść posta o tej Grze. Wolne miejsca liczy tak jak Strona Gry dla osoby z linku (countSpots). */
export function gamePost(gameId: string, game: GamePageData, now: Date): string {
  return sharePost({ ...game, freeSpots: countSpots({ ...game, now }).free, link: gameUrl(gameId) });
}
