import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { errorCode } from "@/db/error-code";
import { getProfile } from "@/db/profiles";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Id i e-mail osoby, która potwierdziła adres kodem, albo null. getClaims sprawdza podpis i ważność tokenu,
 * więc podrobione ciasteczko nic nie da (samo getSession by mu uwierzyło).
 * cache(): w jednym wejściu na stronę sprawdzamy to raz.
 *
 * Nie wołaj tego w try/catch: Next przerywa tu przygotowywanie strony z wyprzedzeniem i musi to zauważyć.
 */
export const getSessionUser = cache(async (): Promise<{ id: string; email: string } | null> => {
  // Supabase porównuje ważność tokenu z zegarem, a na to Next pozwala dopiero przy prawdziwym wejściu,
  // nie wtedy, gdy przygotowuje stronę z wyprzedzeniem dla widocznego linku.
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  return data ? { id: data.claims.sub, email: data.claims.email ?? "" } : null;
});

export async function getSessionUserId(): Promise<string | null> {
  return (await getSessionUser())?.id ?? null;
}

/** Konto osoby o id ze sprawdzonej sesji: null, gdy nie podała jeszcze imienia, "error" przy awarii bazy. */
export async function loadProfile(userId: string) {
  try {
    return await getProfile(userId);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Konto: błąd bazy", errorCode(error));
    return "error";
  }
}

/**
 * Zalogowana osoba, czyli taka, która ma sesję i Konto. Kto potwierdził kod, ale nie podał imienia, dostaje null.
 */
export const getCurrentPlayer = cache(async () => {
  const userId = await getSessionUserId();
  return userId ? loadProfile(userId) : null;
});
