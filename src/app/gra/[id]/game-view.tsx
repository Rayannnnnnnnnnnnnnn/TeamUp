import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ExtraInfo } from "@/components/game/extra-info";
import { GameBanner } from "@/components/game/game-banner";
import { LevelBlock } from "@/components/game/level-block";
import { PaymentBlock } from "@/components/game/payment-block";
import { PlayerList } from "@/components/game/player-list";
import { PriceBlock } from "@/components/game/price-block";
import { RosterList } from "@/components/game/roster-list";
import { StateNotice } from "@/components/game/state-notice";
import { ViewerNotice, type ViewerState } from "@/components/game/viewer-notice";
import { formatDay, formatTime } from "@/lib/format";
import { getGameState, getSignupTarget } from "@/lib/game-state";
import { countRosterSpots, countSpots } from "@/lib/spots";
import { loadGame } from "./load-game";
import { loadViewer } from "./load-viewer";
import { Signup } from "./signup";

/**
 * Treść Strony Gry. Stan Gry decyduje, które bloki widać: zaplanowana (SG-01, SG-02), odwołana (SG-14),
 * rozpoczęta i zakończona (SG-15), a to, kto ogląda – czy może się zapisać. Gracz z Listy Gry widzi zamiast
 * Ceny swoją Wpłatę i imiona, także po rozpoczęciu Gry (SG-06 – SG-10).
 * Wymaga <Suspense> w stronie, która jej używa.
 */
export async function GameView({ id }: { id: string }) {
  // Dalszy kod rusza dopiero przy prawdziwym wejściu, nie w czasie budowania.
  await connection();

  const now = new Date();
  const [result, viewer] = await Promise.all([loadGame(id), loadViewer(id, now)]);
  if (result === "error" || viewer === "error") {
    return (
      <p role="alert" className="px-4 pt-banner-pad-top type-body">
        Nie udało się wczytać Gry. Spróbuj ponownie za chwilę.
      </p>
    );
  }
  if (result === null) notFound();

  const { signups, ...game } = result;
  const state = getGameState({ ...game, now });
  const spots = countSpots({ ...game, signups, now });
  const { roster } = viewer;
  const isOnRoster = viewer.ownStatus === "confirmed" || roster !== null;
  const viewerState = state === "planned" && !isOnRoster ? getViewerState(viewer, game.organizerId) : null;
  const canSignUp = !isOnRoster && (viewerState === null || viewerState === "expired");
  // Kto ma trzymane miejsce, nie potrzebuje wolnego.
  const signupTarget = !canSignUp ? null : getSignupTarget(state, viewer.hold ? 1 : spots.free);

  return (
    <>
      <h1 className="sr-only">Gra: {game.venue.name || game.venue.address}</h1>
      <GameBanner state={state} startsAt={game.startsAt} endsAt={game.endsAt} venue={game.venue} />
      <div className="px-4 pb-6">
        {viewerState && <ViewerNotice state={viewerState} free={spots.free} />}
        {/* Że Gra trwa albo się skończyła, Gracz z listy wie z banera; „Zapisy są zamknięte” go nie dotyczy */}
        {(state === "cancelled" || (state !== "planned" && !roster)) && <StateNotice state={state} cancelReason={game.cancelReason} />}
        {roster && <PaymentBlock {...roster.payment} organizerName={game.organizerName} />}
        <LevelBlock levels={game.levels} squadType={game.squadType} />
        {roster && state !== "cancelled" && (
          <RosterList
            {...countRosterSpots({ onRoster: roster.players.length, maxPlayers: game.maxPlayers, signups, now })}
            players={roster.players}
            maxPlayers={game.maxPlayers}
            showFreeSpots={state === "planned"}
          />
        )}
        {state === "planned" && !roster && (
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
              {...spots}
              signedUp={!canSignUp}
              // Organizator, który gra, ma miejsce bez Zapisu (decyzja 152).
              hasOwn={isOnRoster || (viewerState === "organizer" && game.organizerPlays)}
              maxPlayers={game.maxPlayers}
              minPlayers={game.minPlayers}
            />
          </>
        )}
        {(state === "planned" || state === "cancelled" || roster) && (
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
      <Signup
        gameId={id}
        target={signupTarget}
        viewer={viewer.kind}
        expired={viewerState === "expired"}
        when={`${formatDay(game.startsAt)}, ${formatTime(game.startsAt)}–${formatTime(game.endsAt)}`}
        where={[game.venue.name, game.venue.address, game.venue.city].filter(Boolean).join(", ")}
        cashAllowed={game.cashAllowed}
        multisportPrice={game.multisportPrice}
        // Krok z kodem jest dla niezalogowanych; zalogowany zapisuje się od razu, a serwer użyje trzymanego miejsca.
        hold={
          viewer.hold && viewer.kind === "guest" && signupTarget
            ? {
                name: viewer.hold.name,
                email: viewer.hold.email,
                paymentMethod: viewer.hold.paymentMethod,
                hasMultisport: viewer.hold.hasMultisport,
                secondsLeft: Math.ceil((viewer.hold.expiresAt.getTime() - now.getTime()) / 1000),
                expiresAt: viewer.hold.expiresAt.toISOString(),
              }
            : null
        }
      />
    </>
  );
}

type Viewer = Exclude<Awaited<ReturnType<typeof loadViewer>>, "error">;

/** Osoba spoza Listy Gry. null: zwykła osoba niezapisana */
function getViewerState({ userId, ownStatus, expired }: Viewer, organizerId: string): ViewerState | null {
  if (ownStatus === "waitlist_confirmed") return "on_waitlist";
  if (ownStatus === "removed") return "removed";
  if (userId === organizerId) return "organizer";
  return expired ? "expired" : null;
}
