import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Ball } from "@/components/game/ball";
import { ExtraInfo } from "@/components/game/extra-info";
import { GameBanner } from "@/components/game/game-banner";
import { LevelBlock } from "@/components/game/level-block";
import { PlayerList } from "@/components/game/player-list";
import { PriceBlock } from "@/components/game/price-block";
import { StateNotice } from "@/components/game/state-notice";
import { Button } from "@/components/ui/button";
import { getGameState, getSignupTarget } from "@/lib/game-state";
import { countSpots } from "@/lib/spots";
import { loadGame } from "./load-game";

/**
 * Treść Strony Gry dla osoby niezapisanej. Stan Gry decyduje, które bloki widać:
 * zaplanowana (SG-01, SG-02), odwołana (SG-14), rozpoczęta i zakończona (SG-15).
 * Wymaga <Suspense> w stronie, która jej używa.
 */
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
  if (result === null) notFound();

  const { signups, ...game } = result;
  const now = new Date();
  const state = getGameState({ ...game, now });
  const { taken, free, waitlist } = countSpots({ ...game, signups, now });
  const signupTarget = getSignupTarget(state, free);

  return (
    <>
      <h1 className="sr-only">Gra: {game.venue.name || game.venue.address}</h1>
      <GameBanner state={state} startsAt={game.startsAt} endsAt={game.endsAt} venue={game.venue} />
      <div className="px-4 pb-6">
        {state !== "planned" && <StateNotice state={state} cancelReason={game.cancelReason} />}
        <LevelBlock levels={game.levels} squadType={game.squadType} />
        {state === "planned" && (
          <>
            <PriceBlock
              venueCost={game.venueCost}
              maxPlayers={game.maxPlayers}
              minPlayers={game.minPlayers}
              multisportPrice={game.multisportPrice}
              cashAllowed={game.cashAllowed}
              refundHours={game.refundHours}
            />
            <PlayerList
              taken={taken}
              free={free}
              waitlist={waitlist}
              maxPlayers={game.maxPlayers}
              minPlayers={game.minPlayers}
            />
          </>
        )}
        {(state === "planned" || state === "cancelled") && (
          <ExtraInfo
            description={game.description}
            entrance={game.entrance}
            parking={game.parking}
            directions={game.directions}
            courtSector={game.courtSector}
          />
        )}
        <div className="flex items-center gap-3 pt-5.5 pb-2">
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-banner type-value text-on-banner">
            {game.organizerName.charAt(0).toUpperCase()}
          </span>
          <p className="min-w-0 type-secondary wrap-anywhere text-text-muted">{game.organizerName} organizuje</p>
        </div>
      </div>
      {/* Przyciski jeszcze nic nie robią: zapis powstanie w kolejnych zadaniach. */}
      <Ball>
        {signupTarget && <Button>{signupTarget === "roster" ? "Zapisz się" : "Zapisz się na Listę rezerwową"}</Button>}
      </Ball>
    </>
  );
}
