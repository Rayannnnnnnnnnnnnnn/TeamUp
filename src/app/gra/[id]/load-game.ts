import "server-only";
import { cache } from "react";
import { errorCode } from "@/db/error-code";
import { getGamePage } from "@/db/game-page";

/**
 * Gra do Strony Gry: null, gdy jej nie ma, "error" przy awarii bazy.
 * O tę samą Grę pytają metadane i treść strony, a cache() sprawia, że w jednym wejściu baza odpowiada raz.
 */
export const loadGame = cache(async (id: string) => {
  try {
    return await getGamePage(id);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Strona Gry: błąd bazy", errorCode(error));
    return "error";
  }
});
