// Adres i klucz publiczny Supabase. Nazwy muszą być wpisane w całości:
// Next podstawia zmienne NEXT_PUBLIC_ w kodzie przeglądarki w czasie budowania.
export function supabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Brak zmiennych NEXT_PUBLIC_SUPABASE_… (zob. .env.example)");
  }
  return { url, key };
}
