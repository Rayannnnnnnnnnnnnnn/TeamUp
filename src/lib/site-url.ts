/**
 * Pełny adres serwisu, bez ukośnika na końcu. VERCEL_PROJECT_PRODUCTION_URL ustawia Vercel; bez niej, np. lokalnie,
 * zostaje adres wdrożenia. Zmienną zna tylko serwer, więc komponent klienta dostaje gotowy link.
 */
export const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "letsteamup.pl"}`;

/** Link do Gry, ten sam przy każdym udostępnieniu (WO-05-2) */
export const gameUrl = (gameId: string) => `${siteUrl}/gra/${gameId}`;
