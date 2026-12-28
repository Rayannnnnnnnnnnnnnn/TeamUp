import "server-only";
import { IconShare2 } from "@tabler/icons-react";
import { notFound } from "next/navigation";
import { OrganizerPanel } from "@/components/organizer/organizer-panel";
import { ShareSheet } from "@/components/organizer/share-sheet";
import { Button } from "@/components/ui/button";
import { errorCode } from "@/db/error-code";
import type { GamePageData } from "@/db/game-page";
import { getOrganizerPanel } from "@/db/organizer-panel";
import { getSessionUserId } from "@/lib/auth/session";
import { getGameState } from "@/lib/game-state";
import { gameUrl } from "@/lib/site-url";
import { gamePost } from "./game-post";
import { LoadError } from "./load-error";
import { loadGame } from "./load-game";

type OrganizerViewProps = {
  id: string;
  game: GamePageData;
  /** Id osoby ze sprawdzonej sesji */
  organizerId: string;
  now: Date;
};

/** Strona Gry dla jej Organizatora (OG-01): czyta Zapisy i Wpłaty, a układ jest w OrganizerPanel. */
export async function OrganizerView({ id, game, organizerId, now }: OrganizerViewProps) {
  const signups = await loadPanel(id, organizerId);
  if (signups === "error") return <LoadError />;
  // Zapytanie samo sprawdza, czyja to Gra. null byłby tu tylko wtedy, gdyby Gra właśnie zniknęła.
  if (signups === null) notFound();

  const state = getGameState({ ...game, now });
  return (
    <OrganizerPanel
      gameId={id}
      game={game}
      state={state}
      signups={signups}
      now={now}
      share={
        state === "planned" && (
          <ShareSheet
            gameId={id}
            link={gameUrl(id)}
            post={gamePost(id, game, now)}
            trigger={<Button><IconShare2 aria-hidden size={20} />Udostępnij Grę</Button>}
          />
        )
      }
    />
  );
}

async function loadPanel(id: string, organizerId: string) {
  try {
    return await getOrganizerPanel(id, organizerId);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Panel Organizatora: błąd bazy", errorCode(error));
    return "error";
  }
}

/** Ikona „Udostępnij Grę” w górnym pasku. Pasek jest widoczny od razu, a ona dochodzi, gdy wiadomo, kto patrzy. */
export async function ShareIcon({ id }: { id: string }) {
  // Sesja i Gra są w cache(): treść strony pyta o to samo, więc baza odpowiada raz.
  const [userId, game] = await Promise.all([getSessionUserId(), loadGame(id)]);
  if (!game || game === "error" || game.organizerId !== userId) return null;
  const now = new Date();
  if (getGameState({ ...game, now }) !== "planned") return null;

  return (
    <ShareSheet
      gameId={id}
      link={gameUrl(id)}
      post={gamePost(id, game, now)}
      trigger={
        <button type="button" aria-label="Udostępnij Grę" className="flex size-touch-min cursor-pointer items-center justify-center rounded-md">
          <IconShare2 aria-hidden size={22} />
        </button>
      }
    />
  );
}
