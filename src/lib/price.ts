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
