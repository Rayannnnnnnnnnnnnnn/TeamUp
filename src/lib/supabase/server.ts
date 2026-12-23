import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseEnv } from "./env";

// Klient Supabase dla serwera, tworzony osobno dla każdego żądania, bo czyta jego ciasteczka.
// Tylko logowanie i sesja: dane czyta i zapisuje serwer przez Drizzle (decyzja 167).
export async function createSupabaseServerClient() {
  const { url, key } = supabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Component nie może zapisywać ciasteczek (Server Action i route handler mogą).
          // Odświeżanie sesji przejmie proxy.ts, który dojdzie razem z logowaniem.
        }
      },
    },
  });
}
