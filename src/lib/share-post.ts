import { formatPrice, formatShortDate, formatTime, formatWeekday } from "./format";
import { sortLevels, type Level } from "./levels";
import { calculatePrice } from "./price";

type SharePostInput = {
  levels: Level[];
  startsAt: Date;
  endsAt: Date;
  venue: { name: string | null; address: string };
  venueCost: number;
  maxPlayers: number;
  multisportPrice: number | null;
  /** Wolne miejsca dla nowych osób, z chwili kopiowania (WO-05-2) */
  freeSpots: number;
  /** Pełny adres z https://, żeby Facebook zrobił z niego odnośnik */
  link: string;
};

/** Treść posta na grupę, według szablonu z opisu grupy (WO-05-1). */
export function sharePost(game: SharePostInput): string {
  const price = calculatePrice(game);
  return [
    `${sortLevels(game.levels).join(" / ")} - ${formatWeekday(game.startsAt)} ${formatShortDate(game.startsAt)}, ` +
      `${formatTime(game.startsAt)}–${formatTime(game.endsAt)}`,
    [game.venue.name, game.venue.address].filter(Boolean).join(", "),
    `Cena: ${formatPrice(price)}`,
    // Gdy Gra jest za darmo dla wszystkich, karta niczego nie zmienia.
    game.multisportPrice !== null && price > 0 && `Z kartą Multisport: ${formatPrice(game.multisportPrice)}`,
    `Wolne miejsca: ${game.freeSpots}`,
    `Zapisy: ${game.link}`,
  ]
    .filter(Boolean)
    .join("\n");
}
