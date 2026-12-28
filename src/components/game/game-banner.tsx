import { IconArrowRight, IconCalendar, IconMapPin } from "@tabler/icons-react";
import { formatDay, formatTime } from "@/lib/format";
import type { GameState } from "@/lib/game-state";
import { directionsUrl } from "@/lib/maps";

type GameBannerProps = {
  state: GameState;
  startsAt: Date;
  endsAt: Date;
  venue: { name: string | null; address: string; city: string };
  /** Panel Organizatora: przed Grą ma oznaczenie „Organizujesz” i nie ma „prowadź” */
  isOrganizer?: boolean;
};

const stateLabels: Record<Exclude<GameState, "planned">, string> = {
  started: "Rozpoczęta",
  finished: "Zakończona",
  cancelled: "Odwołana",
};

/** Baner z terminem i Obiektem sportowym. Gra, na którą nie ma już zapisów, ma oznaczenie stanu i nie ma „prowadź”. */
export function GameBanner({ state, startsAt, endsAt, venue, isOrganizer = false }: GameBannerProps) {
  const fullAddress = `${venue.address}, ${venue.city}`;
  const isCancelled = state === "cancelled";
  const label = state !== "planned" ? stateLabels[state] : isOrganizer ? "Organizujesz" : null;

  return (
    <div className="bg-banner px-4 pt-banner-pad-top pb-7.5 text-on-banner">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 type-body text-on-banner-muted">
          <IconCalendar aria-hidden size={16} className="shrink-0" />
          {formatDay(startsAt)}
        </p>
        {label && (
          <p className="flex h-7 shrink-0 items-center rounded-sm bg-glass-fill px-2.5 type-label font-semibold shadow-glass-edge">
            {label}
          </p>
        )}
      </div>
      <p className={`type-clock-xl ${state === "planned" ? "mt-5" : "mt-4"} ${isCancelled ? "line-through decoration-3 opacity-55" : ""}`}>
        <time dateTime={startsAt.toISOString()}>{formatTime(startsAt)}</time>
      </p>
      {/* Mały tekst przygaszony słabiej niż zegar, żeby zachować kontrast 4,5:1 */}
      <p className={`-mt-1 type-body leading-5 text-on-banner-muted ${isCancelled ? "line-through opacity-85" : ""}`}>
        do <time dateTime={endsAt.toISOString()} className="font-semibold tabular-nums">{formatTime(endsAt)}</time>
      </p>
      <div className="mt-5 flex items-center justify-between gap-3">
        {/* Nazwę i adres wpisuje użytkownik: React wstawia je jako zwykły tekst, a długie słowa się łamią */}
        <div className="min-w-0 wrap-anywhere">
          <p className="flex gap-1.5 type-value">
            <IconMapPin aria-hidden size={16} className="mt-1 shrink-0" />
            {venue.name || fullAddress}
          </p>
          {venue.name && <p className="pl-5.5 type-secondary text-on-banner-muted">{fullAddress}</p>}
        </div>
        {/* Pigułka ma 40 px, a niewidoczne ::after powiększa cel dotyku do 48 px. Link otwiera się w tej samej
            karcie, bo w przeglądarkach wbudowanych w Messengera i Facebooka nowe karty bywają zawodne (WO-05-7). */}
        {state === "planned" && !isOrganizer && (
          <a
            href={directionsUrl(venue)}
            rel="noreferrer"
            className="relative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-pill bg-glass-fill px-3.5 type-secondary font-semibold shadow-glass-edge backdrop-blur-glass-btn after:absolute after:inset-x-0 after:-inset-y-1"
          >
            prowadź
            <span className="sr-only"> do obiektu w Mapach Google</span>
            <IconArrowRight aria-hidden size={15} className="text-accent" />
          </a>
        )}
      </div>
    </div>
  );
}
