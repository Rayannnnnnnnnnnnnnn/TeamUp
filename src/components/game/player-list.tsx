import { IconUser } from "@tabler/icons-react";
import { formatFreeSpots } from "@/lib/format";
import { Block } from "./block";

type PlayerListProps = { taken: number; free: number; maxPlayers: number; minPlayers: number | null };

/** Lista Gry dla osoby niezapisanej: same liczby, bez imion (WO-05-6). */
export function PlayerList({ taken, free, maxPlayers, minPlayers }: PlayerListProps) {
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
      <div role="img" aria-label={`Zajęte miejsca: ${taken} z ${maxPlayers}`} className={`flex flex-wrap ${layout}`}>
        {Array.from({ length: taken }, (_, i) => (
          <span key={`taken-${i}`} className="flex size-6 items-center justify-center rounded-full bg-surface-field text-text-muted">
            <IconUser size={14} />
          </span>
        ))}
        {Array.from({ length: free }, (_, i) => (
          <span key={`free-${i}`} className="size-6 rounded-full border-[1.5px] border-dashed border-slot-empty" />
        ))}
      </div>
      <div>
        <p className="type-value">{formatFreeSpots(free)}</p>
        <p className="mt-0.5 type-secondary text-text-muted">
          {minPlayers !== null && `minimum ${minPlayers} ${minPlayers === 1 ? "Gracza" : "Graczy"} · `}
          imiona zobaczysz po zapisie
        </p>
      </div>
    </Block>
  );
}
