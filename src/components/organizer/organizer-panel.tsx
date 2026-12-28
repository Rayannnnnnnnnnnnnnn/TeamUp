import type { ReactNode } from "react";
import { Ball } from "@/components/game/ball";
import { ExtraInfo } from "@/components/game/extra-info";
import { GameBanner } from "@/components/game/game-banner";
import { StateNotice } from "@/components/game/state-notice";
import type { GamePageData } from "@/db/game-page";
import type { GameState } from "@/lib/game-state";
import { departureLabel, groupDepartures, listRefunds, settleCancelled, summarizePayments, type PaidSignup, type PanelSignup } from "@/lib/organizer-panel";
import { confirmTarget, undoTarget } from "@/lib/payment-confirm";
import { calculatePrice } from "@/lib/price";
import { countRosterSpots } from "@/lib/spots";
import { CancelledSettlement } from "./cancelled-settlement";
import { Departures } from "./departures";
import { OrganizerRoster } from "./organizer-roster";
import { PaymentFeedback } from "./payment-feedback";
import type { PaymentRowData } from "./payment-row";
import { PaymentSummary } from "./payment-summary";
import { Waitlist } from "./waitlist";

type OrganizerPanelProps = {
  gameId: string;
  game: GamePageData;
  state: GameState;
  /** Zapisy z getOrganizerPanel */
  signups: PanelSignup[];
  now: Date;
  /** Przycisk na piłce; jest tylko przed rozpoczęciem Gry */
  share: ReactNode;
};

/**
 * Układ panelu Organizatora (OG-01), z gotowych danych. Do komponentów klienta idą tylko imiona i Wpłaty
 * w kształcie PaymentRowData: bez id Graczy.
 */
export function OrganizerPanel({ gameId, game, state, signups, now, share }: OrganizerPanelProps) {
  const isOpen = state === "planned";
  const price = calculatePrice(game);
  // Gdy cała Gra jest za darmo, karta Multisport niczego nie zmienia.
  const usesCard = (signup: PanelSignup) => signup.hasMultisport && price > 0;

  function toRow(signup: PaidSignup): PaymentRowData {
    const { payment, name, method } = signup;
    const isGone = signup.status !== "confirmed";
    return {
      id: payment.id,
      name,
      amount: payment.amount,
      status: payment.status,
      method,
      hasMultisport: usesCard(signup),
      departure: isGone ? departureLabel(signup) : null,
      confirmTo: confirmTarget({ ...payment, method, signupStatus: signup.status, withdrawnAt: signup.withdrawnAt, startsAt: game.startsAt, refundHours: game.refundHours, gameState: state }),
      canUndo: undoTarget({ ...payment, gameState: state }) !== null,
    };
  }

  /** „BLIK, karta Multisport”. Kto gra za darmo, nie ma sposobu płatności. */
  const paymentDetail = (signup: PanelSignup) =>
    [
      signup.payment?.amount !== 0 && (signup.method === "blik" ? "BLIK" : "gotówka na miejscu"),
      usesCard(signup) && "karta Multisport",
    ]
      .filter(Boolean)
      .join(", ");

  const roster = signups.filter((signup): signup is PaidSignup => signup.status === "confirmed" && signup.payment !== null);
  const waiting = signups.filter(({ status }) => status === "waitlist_confirmed");
  const departures = groupDepartures(signups);
  const spots = countRosterSpots({
    onRoster: roster.length + (game.organizerPlays ? 1 : 0),
    maxPlayers: game.maxPlayers,
    signups: game.signups,
    now,
  });
  const joiningWaitlist = Math.max(0, spots.waitlist - waiting.length);

  return (
    <>
      <GameBanner state={state} startsAt={game.startsAt} endsAt={game.endsAt} venue={game.venue} isOrganizer />
      <div className="px-4 pb-6">
        {state === "cancelled" ? (
          <>
            <StateNotice state={state} cancelReason={game.cancelReason} />
            <CancelledSettlement {...settleCancelled(signups)} />
          </>
        ) : (
          <PaymentFeedback gameId={gameId}>
            <PaymentSummary
              {...summarizePayments(signups)}
              refunds={listRefunds(signups)}
              price={price}
              multisportPrice={game.multisportPrice}
            />
            <OrganizerRoster
              {...spots}
              organizerName={game.organizerPlays ? game.organizerName : null}
              rows={roster.map((signup) => ({ payment: toRow(signup), detail: paymentDetail(signup) }))}
              maxPlayers={game.maxPlayers}
              isOpen={isOpen}
            />
            {(waiting.length > 0 || (isOpen && joiningWaitlist > 0)) && (
              <Waitlist
                people={waiting.map((signup) => ({ name: signup.name, detail: paymentDetail(signup) }))}
                inProgress={joiningWaitlist}
                isOpen={isOpen}
              />
            )}
            {departures.length > 0 && (
              <Departures people={departures.map(({ name, isBack, signups }) => ({ name, isBack, payments: signups.map(toRow) }))} />
            )}
            <ExtraInfo
              description={game.description}
              entrance={game.entrance}
              parking={game.parking}
              directions={game.directions}
              courtSector={game.courtSector}
            />
          </PaymentFeedback>
        )}
      </div>
      <Ball>{share}</Ball>
    </>
  );
}
