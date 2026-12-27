import { IconChevronUp, IconHourglass, IconPlus, IconRepeat, IconUser } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { formatFreeSpots, formatInProgress, formatWaitlist } from "@/lib/format";
import { listSpots, type Spot, type Spots } from "@/lib/spots";
import { Block } from "./block";

type PlayerListProps = Spots & {
  maxPlayers: number;
  minPlayers: number | null;
  /** Osoba jest już na liście, więc nie zachęcamy jej do zapisu */
  signedUp: boolean;
  /** Jedno z zajętych miejsc należy do tej osoby: zapisany Gracz albo Organizator, który gra */
  hasOwn: boolean;
};

const spotLooks: Record<Spot, { className: string; content?: ReactNode }> = {
  own: { className: "bg-banner-bottom type-label font-semibold text-on-banner", content: "Ty" },
  taken: { className: "bg-surface-field text-text-muted", content: <IconUser size={14} /> },
  in_progress: { className: "border-[1.5px] border-accent text-accent", content: <IconHourglass size={14} /> },
  free: { className: "border-[1.5px] border-dashed border-slot-empty" },
};

/** Lista Gry dla osoby niezapisanej: same liczby, bez imion (WO-05-6). Przy pełnej Grze także Lista rezerwowa. */
export function PlayerList({ taken, free, waitlist, inProgress, maxPlayers, minPlayers, signedUp, hasOwn }: PlayerListProps) {
  const isFull = free === 0;
  const details = [
    isFull && formatWaitlist(waitlist),
    inProgress > 0 && formatInProgress(inProgress),
    !isFull && minPlayers !== null && `minimum ${minPlayers} ${minPlayers === 1 ? "Gracza" : "Graczy"}`,
    !isFull && !signedUp && inProgress === 0 && "imiona zobaczysz po zapisie",
  ].filter(Boolean);

  // Do 13 kółek mieści się w jednym rzędzie na całą szerokość; więcej łamie się na kolejne rzędy.
  const layout = maxPlayers <= 13 ? "justify-between gap-y-2" : "gap-2";

  return (
    <Block>
      <div className="flex items-baseline justify-between">
        <h2 className="type-section">Lista gry</h2>
        {/* Czytnik ekranu dostaje tę samą liczbę z opisu kółek poniżej */}
        <p aria-hidden className="type-counter">
          <span className="text-accent">{taken}</span>
          <span className="text-text-muted">/{maxPlayers}</span>
        </p>
      </div>
      <div
        role="img"
        aria-label={`Zajęte miejsca: ${taken} z ${maxPlayers}${hasOwn ? ", w tym Twoje" : ""}`}
        className={`flex flex-wrap ${layout}`}
      >
        {listSpots({ taken, free, inProgress, hasOwn }).map((spot, i) => (
          <span key={i} className={`flex size-6 items-center justify-center rounded-full ${spotLooks[spot].className}`}>
            {spotLooks[spot].content}
          </span>
        ))}
      </div>
      {/* Czytnik ekranu ma „w tym Twoje” w opisie kółek powyżej */}
      {hasOwn && <p aria-hidden className="-mt-1 type-secondary text-text-secondary">Wyróżnione kółko to Ty.</p>}
      {isFull && <WaitlistQueue count={waitlist} />}
      <div>
        <p className="type-value">{formatFreeSpots(free)}</p>
        {details.length > 0 && <p className="mt-0.5 type-secondary text-text-muted">{details.join(" · ")}</p>}
      </div>
      {isFull && !signedUp && (
        <div className="flex items-start gap-2.5">
          <IconRepeat aria-hidden size={18} className="mt-px shrink-0 text-text-muted" />
          <p className="type-secondary text-text-secondary">
            Możesz zapisać się na Listę rezerwową. Gdy zwolni się miejsce, wskoczysz na Listę Gry automatycznie
            i dostaniesz powiadomienie na e-mail. Płacisz dopiero po wejściu na Listę Gry.
          </p>
        </div>
      )}
    </Block>
  );
}

/** Kolejka Listy rezerwowej: numery bez imion, a na końcu wolne miejsce dla nowej osoby. */
function WaitlistQueue({ count }: { count: number }) {
  return (
    // Liczbę osób podaje tekst pod kółkami, więc czytnik ekranu pomija rysunek
    <div aria-hidden className="flex items-start gap-2.5 text-text-muted">
      <span className="flex h-7 shrink-0 items-center gap-2.5 type-label">
        rezerwa
        <IconChevronUp size={16} />
      </span>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className="flex size-7 items-center justify-center rounded-full bg-surface-field type-label font-semibold tabular-nums">
            {i + 1}
          </span>
        ))}
        <span className="flex size-7 items-center justify-center rounded-full border-[1.5px] border-dashed border-slot-empty">
          <IconPlus size={14} />
        </span>
      </div>
    </div>
  );
}
