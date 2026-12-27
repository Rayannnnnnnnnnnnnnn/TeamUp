import { createHash, timingSafeEqual } from "node:crypto";

const hash = (text: string) => createHash("sha256").update(text).digest();

/**
 * Czy żądanie ma nagłówek „Authorization: Bearer <CRON_SECRET>”. Bez CRON_SECRET na serwerze odmawia każdemu.
 * Porównujemy skróty, zawsze tak samo długo: z czasu odpowiedzi nie da się zgadywać sekretu.
 */
export function hasCronSecret(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("Zadania: na serwerze brakuje zmiennej CRON_SECRET");
    return false;
  }
  return timingSafeEqual(hash(request.headers.get("authorization") ?? ""), hash(`Bearer ${secret}`));
}
