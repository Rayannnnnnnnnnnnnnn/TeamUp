// Ciasteczko z losowym id trzymanego miejsca. Jest httpOnly, więc skrypty na stronie go nie odczytają,
// i osobne dla każdej Gry, bo przeglądarka wysyła je tylko pod adres tej Gry.
export const HOLD_COOKIE = "teamup-zapis";

export const holdCookiePath = (gameId: string) => `/gra/${gameId}`;
