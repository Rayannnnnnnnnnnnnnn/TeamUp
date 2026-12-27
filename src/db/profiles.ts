import "server-only";
import { eq } from "drizzle-orm";
import { db } from "./index";
import { profiles } from "./schema";

/** Konto (profiles) o danym id; null, gdy osoba potwierdziła e-mail, ale nie podała jeszcze imienia. */
export async function getProfile(id: string) {
  const [profile] = await db.select({ id: profiles.id, name: profiles.name }).from(profiles).where(eq(profiles.id, id));
  return profile ?? null;
}

/**
 * Zakłada Konto. id musi pochodzić ze sprawdzonej sesji.
 * Podwójne kliknięcie nie szkodzi: istniejące Konto zostaje bez zmian.
 */
export async function createProfile(id: string, name: string) {
  await db.insert(profiles).values({ id, name }).onConflictDoNothing();
}
