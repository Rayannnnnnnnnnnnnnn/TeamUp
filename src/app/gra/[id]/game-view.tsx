import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Ball } from "@/components/game/ball";
import { ExtraInfo } from "@/components/game/extra-info";
import { GameBanner } from "@/components/game/game-banner";
import { LevelBlock } from "@/components/game/level-block";
import { PlayerList } from "@/components/game/player-list";
import { PriceBlock } from "@/components/game/price-block";
import { Button } from "@/components/ui/button";
import { errorCode } from "@/db/error-code";
import { getGamePage } from "@/db/game-page";
import { countSpots, isSignupOpen } from "@/lib/spots";

/** Treść Strony Gry dla osoby niezapisanej (SG-01). Wymaga <Suspense> w stronie, która jej używa. */
export async function GameView({ id }: { id: string }) {
  // Dalszy kod rusza dopiero przy prawdziwym wejściu, nie w czasie budowania.
  await connection();

  const result = await loadGame(id);
  if (result === "error") {
    return (
      <p role="alert" className="px-4 pt-banner-pad-top type-body">
        Nie udało się wczytać Gry. Spróbuj ponownie za chwilę.
      </p>
    );
  }
  // Poza try/catch: notFound() działa przez rzucenie wyjątku, który musi zauważyć Next.
  if (result === null) notFound();

  const { signups, ...game } = result;
  const now = new Date();
  const { taken, free } = countSpots({ ...game, signups, now });

  return (
    <>
      <h1 className="sr-only">Gra: {game.venue.name || game.venue.address}</h1>
      <GameBanner startsAt={game.startsAt} endsAt={game.endsAt} venue={game.venue} />
      <div className="px-4 pb-6">
        <LevelBlock levels={game.levels} squadType={game.squadType} />
        <PriceBlock
          venueCost={game.venueCost}
          maxPlayers={game.maxPlayers}
          minPlayers={game.minPlayers}
          multisportPrice={game.multisportPrice}
          cashAllowed={game.cashAllowed}
          refundHours={game.refundHours}
        />
        <PlayerList taken={taken} free={free} maxPlayers={game.maxPlayers} minPlayers={game.minPlayers} />
        <ExtraInfo
          description={game.description}
          entrance={game.entrance}
          parking={game.parking}
          directions={game.directions}
          courtSector={game.courtSector}
        />
        <div className="flex items-center gap-3 pt-5.5 pb-2">
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-banner type-value text-on-banner">
            {game.organizerName.charAt(0).toUpperCase()}
          </span>
          <p className="min-w-0 type-secondary wrap-anywhere text-text-muted">{game.organizerName} organizuje</p>
        </div>
      </div>
      {/* Osobne widoki Gry pełnej, odwołanej i rozpoczętej (SG-02, SG-14, SG-15) powstaną w kolejnym zadaniu.
          Przycisk jeszcze nic nie robi: zapis to zadanie 4 Sprintu 1. */}
      <Ball>
        {isSignupOpen({ status: game.status, startsAt: game.startsAt, freeSpots: free, now }) && <Button>Zapisz się</Button>}
      </Ball>
    </>
  );
}

async function loadGame(id: string) {
  try {
    return await getGamePage(id);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Strona Gry: błąd bazy", errorCode(error));
    return "error";
  }
}
