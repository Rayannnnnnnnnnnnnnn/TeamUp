"use server";
// Server Actions logowania: działają na serwerze, a przeglądarka tylko je wywołuje.
// Każda sama sprawdza sesję, bo można ją wywołać także spoza naszego formularza.

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { errorCode } from "@/db/error-code";
import { createProfile } from "@/db/profiles";
import { checkName } from "@/lib/auth/inputs";
import { safeReturnPath } from "@/lib/auth/return-path";
import { getSessionUserId, loadProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * LG-02, po dobrym kodzie: kto ma Konto, wraca tam, skąd przyszedł, a kto nie ma, dostaje krok z imieniem.
 * Przekierowuje akcja, a nie odświeżona strona: Next pamięta opuszczone strony razem z ich przekierowaniem,
 * więc po wylogowaniu przycisk „Zaloguj się” odsyłałby od razu z powrotem.
 */
export async function finishLogin(returnTo: string): Promise<{ error: string } | undefined> {
  const userId = await getSessionUserId();
  if (!userId) return { error: "Nie udało się zalogować. Sprawdź, czy przeglądarka pozwala na pliki cookie." };

  const profile = await loadProfile(userId);
  if (profile && profile !== "error") redirect(safeReturnPath(returnTo));
  // Strona renderuje się jeszcze raz, a login-view.tsx pokazuje imię albo błąd wczytania Konta.
  refresh();
}

export type NameState = { name: string; error?: string };

/** LG-03: zakłada Konto i wraca tam, skąd osoba przyszła. */
export async function createAccount(_previous: NameState, formData: FormData): Promise<NameState> {
  const typed = String(formData.get("name") ?? "");
  const name = checkName(typed);
  if (name.error !== undefined) return { name: typed, error: name.error };

  const userId = await getSessionUserId();
  if (!userId) return { name: typed, error: "Sesja wygasła. Odśwież stronę i zaloguj się jeszcze raz." };

  try {
    await createProfile(userId, name.value);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Zakładanie Konta: błąd bazy", errorCode(error));
    return { name: typed, error: "Nie udało się założyć Konta. Spróbuj ponownie za chwilę." };
  }
  // Poza try/catch: redirect działa przez rzucenie wyjątku.
  redirect(safeReturnPath(formData.get("returnTo")));
}

/** Wylogowuje tylko w tej przeglądarce. Zmiana ciasteczek sama odświeża stronę, na której kliknięto. */
export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut({ scope: "local" });
}
