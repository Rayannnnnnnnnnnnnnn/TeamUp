import { IconArrowRight, IconCalendar, IconMapPin } from "@tabler/icons-react";
import { formatDay, formatTime } from "@/lib/format";
import { directionsUrl } from "@/lib/maps";

type GameBannerProps = {
  startsAt: Date;
  endsAt: Date;
  venue: { name: string | null; address: string; city: string };
};

/** Baner z terminem i Obiektem sportowym. */
export function GameBanner({ startsAt, endsAt, venue }: GameBannerProps) {
  const fullAddress = `${venue.address}, ${venue.city}`;

  return (
    <div className="bg-banner px-4 pt-banner-pad-top pb-7.5 text-on-banner">
      <p className="flex items-center gap-1.5 type-body text-on-banner-muted">
        <IconCalendar aria-hidden size={16} className="shrink-0" />
        {formatDay(startsAt)}
      </p>
      <p className="mt-5 type-clock-xl">
        <time dateTime={startsAt.toISOString()}>{formatTime(startsAt)}</time>
      </p>
      <p className="-mt-1 type-body leading-5 text-on-banner-muted">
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
        {/* Pigułka ma 40 px, a niewidoczne ::after powiększa cel dotyku do 48 px */}
        <a
          href={directionsUrl(venue)}
          target="_blank"
          rel="noreferrer"
          className="relative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-pill bg-glass-fill px-3.5 type-secondary font-semibold shadow-glass-edge backdrop-blur-glass-btn after:absolute after:inset-x-0 after:-inset-y-1"
        >
          prowadź
          <span className="sr-only"> do obiektu w Mapach Google (nowa karta)</span>
          <IconArrowRight aria-hidden size={15} className="text-accent" />
        </a>
      </div>
    </div>
  );
}
