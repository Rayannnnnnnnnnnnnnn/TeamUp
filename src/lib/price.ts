type PriceInput = {
  /** Koszt wynajmu obiektu w groszach */
  venueCost: number;
  /** Limit miejsc */
  maxPlayers: number;
};

/**
 * Cena dla Gracza w groszach: koszt wynajmu obiektu podzielony przez limit miejsc, zaokrąglony w górę do grosza
 * (decyzja 35). Nie zależy od liczby zapisanych (decyzja 179).
 */
export function calculatePrice({ venueCost, maxPlayers }: PriceInput): number {
  return Math.ceil(venueCost / maxPlayers);
}

type PlayerPriceInput = PriceInput & {
  /** Cena dla posiadaczy karty Multisport w groszach, jeśli Organizator ją podał */
  multisportPrice: number | null;
};

/** Ile płaci Gracz, w groszach. Cena dla posiadaczy karty działa tylko, gdy Organizator ją podał (WO-15-8). */
export function playerPrice(game: PlayerPriceInput, hasMultisport: boolean): number {
  return hasMultisport && game.multisportPrice !== null ? game.multisportPrice : calculatePrice(game);
}
