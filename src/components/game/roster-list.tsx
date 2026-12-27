import { StatusChip } from "@/components/ui/status-chip";
import type { RosterPlayer } from "@/db/roster";
import { formatFreeSpots, formatInProgress, formatWaitlist } from "@/lib/format";
import type { Spots } from "@/lib/spots";
import { Block } from "./block";
import { SpotCounter } from "./spot-counter";

type RosterListProps = Spots & {
  players: RosterPlayer[];
  maxPlayers: number;
  /** Po rozpoczęciu Gry nikt już nie dołączy, więc wolnych miejsc nie podajemy */
  showFreeSpots: boolean;
};

/** Lista Gry z imionami, tylko dla Gracza z tej listy (WO-26-1). Osoby w trakcie zapisu są samą liczbą (WO-26-4). */
export function RosterList({ players, taken, free, inProgress, waitlist, maxPlayers, showFreeSpots }: RosterListProps) {
  const details = [inProgress > 0 && formatInProgress(inProgress), waitlist > 0 && formatWaitlist(waitlist)].filter(Boolean);

  return (
    <Block>
      <SpotCounter taken={taken} maxPlayers={maxPlayers} />
      <p className="sr-only">Zajęte miejsca: {taken} z {maxPlayers}</p>
      <ul className="flex flex-col gap-0.5">
        {players.map(({ name, role, paymentStatus }, i) => (
          // Id Graczy nie wysyłamy do przeglądarki, a imiona mogą się powtarzać, więc kluczem jest miejsce na liście.
          <li key={i} className="flex min-h-12 items-center gap-3">
            <span
              aria-hidden
              className={`flex size-8.5 shrink-0 items-center justify-center rounded-full type-body-sm font-semibold ${role === "you" ? "bg-banner text-on-banner" : "bg-surface-field text-text-secondary"}`}
            >
              {firstLetter(name)}
            </span>
            {/* Długie imię łamie się na kolejne linie, a status zostaje po prawej */}
            <div className="min-w-0 flex-1 py-1">
              <p className={`wrap-anywhere ${role === "you" ? "type-value" : "type-body"}`}>{name}</p>
              {role === "organizer" && <p className="type-helper text-text-muted">organizator</p>}
            </div>
            {paymentStatus && <StatusChip status={paymentStatus} />}
          </li>
        ))}
      </ul>
      {(showFreeSpots || details.length > 0) && (
        <div>
          {showFreeSpots && <p className="type-value">{formatFreeSpots(free)}</p>}
          {details.length > 0 && <p className="mt-0.5 type-secondary text-text-muted">{details.join(" · ")}</p>}
        </div>
      )}
    </Block>
  );
}

/** Pierwszy cały znak, bo emoji i litery ze znakami złożonymi zajmują w tekście więcej niż jedną pozycję. */
const firstLetter = (name: string) => ([...new Intl.Segmenter("pl").segment(name)][0]?.segment ?? "").toUpperCase();
