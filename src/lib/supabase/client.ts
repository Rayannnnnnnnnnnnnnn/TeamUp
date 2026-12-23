import { createBrowserClient } from "@supabase/ssr";
import { supabaseEnv } from "./env";

// Klient Supabase dla przeglądarki (Client Components).
// Tylko logowanie i sesja: dane czyta i zapisuje serwer przez Drizzle (decyzja 167).
export function createSupabaseBrowserClient() {
  const { url, key } = supabaseEnv();
  return createBrowserClient(url, key);
}
