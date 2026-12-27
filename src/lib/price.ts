type PriceInput = {
  /** Koszt wynajmu obiektu w groszach */
  venueCost: number;
  /** Limit miejsc */
  maxPlayers: number;
  /** Minimalna liczba Graczy, jeśli Organizator ją podał */
  minPlayers: number | null;
};

/**
 * Cena dla Gracza w groszach: koszt wynajmu obiektu podzielony przez minimum Graczy,
 * a bez minimum przez limit miejsc (decyzja 30), zaokrąglony w górę do grosza (decyzja 35).
 */
export function calculatePrice({ venueCost, maxPlayers, minPlayers }: PriceInput): number {
  return Math.ceil(venueCost / (minPlayers ?? maxPlayers));
}

type InitialPriceInput = PriceInput & {
  /** Cena dla posiadaczy karty Multisport w groszach, jeśli Organizator ją podał */
  multisportPrice: number | null;
};

/** Kwota początkowa osoby w groszach. Cena dla posiadaczy karty działa tylko, gdy Organizator ją podał (WO-15-8). */
export function initialPrice(game: InitialPriceInput, hasMultisport: boolean): number {
  return hasMultisport && game.multisportPrice !== null ? game.multisportPrice : calculatePrice(game);
}

type CurrentPriceInput = InitialPriceInput & {
  /** Organizator, który gra, bierze udział w podziale kosztu bez Zapisu i bez Wpłaty (decyzja 152) */
  organizerPlays: boolean;
};

export type CurrentPrice = {
  /** Kwota początkowa, czyli najwyższa możliwa */
  initial: number;
  /** Kwota przy obecnej liczbie grających; od rozpoczęcia Gry ostateczna */
  current: number;
  /** Kwota, gdy wszystkie wolne miejsca zajmą osoby bez karty Multisport */
  lowest: number;
};

/**
 * Ile płaci osoba przy obecnej liczbie grających, w groszach (decyzja 178). Gdy kwoty początkowe wszystkich
 * grających dają więcej niż koszt wynajmu, każdy płaci mniej, proporcjonalnie do swojej kwoty (decyzja 161).
 * Bez minimum Graczy Cena się nie zmienia.
 *
 * players: tylko osoby z Zapisem confirmed. Osoby w trakcie zapisu i z Listy rezerwowej się nie liczą.
 */
export function calculateCurrentPrice(
  game: CurrentPriceInput,
  players: { hasMultisport: boolean }[],
  hasMultisport: boolean,
): CurrentPrice {
  const initial = initialPrice(game, hasMultisport);
  if (game.minPlayers === null) return { initial, current: initial, lowest: initial };

  const price = calculatePrice(game);
  let people = players.length;
  let sum = players.reduce((total, player) => total + initialPrice(game, player.hasMultisport), 0);
  if (game.organizerPlays) {
    people++;
    sum += price;
  }
  const freeSpots = Math.max(0, game.maxPlayers - people);

  return {
    initial,
    current: shareOfCost(initial, game.venueCost, sum),
    lowest: shareOfCost(initial, game.venueCost, sum + freeSpots * price),
  };
}

/** initial × venueCost / sum, zaokrąglone w górę do grosza. Liczy resztę z dzielenia, więc nie ma ułamków. */
function shareOfCost(initial: number, venueCost: number, sum: number): number {
  if (sum <= venueCost) return initial;
  const product = initial * venueCost;
  const rest = product % sum;
  return (product - rest) / sum + (rest > 0 ? 1 : 0);
}
