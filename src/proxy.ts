import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseEnv } from "@/lib/supabase/env";

/**
 * Działa przed każdą stroną i Server Action. Odświeża sesję, której token wygasł (po godzinie),
 * bo strona sama nie może zapisać ciasteczek. Nikogo tu nie wpuszczamy ani nie blokujemy:
 * kto jest zalogowany, sprawdza src/lib/auth/session.ts tam, gdzie czytamy dane.
 */
export async function proxy(request: NextRequest) {
  // Bez ciasteczek Supabase nie ma czego odświeżać: Strona Gry dla niezalogowanych
  // i robotów (podgląd linku) nie czeka na nic.
  if (!request.cookies.getAll().some(({ name }) => name.startsWith("sb-"))) return NextResponse.next();

  const newCookies: { name: string; value: string; options: CookieOptions }[] = [];
  const newHeaders: Record<string, string> = {};

  const { url, key } = supabaseEnv();
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        newCookies.push(...cookiesToSet);
        // Zakaz zapamiętywania tej odpowiedzi: inaczej cudza sesja mogłaby trafić do kogoś innego.
        Object.assign(newHeaders, headers);
        // Strona, która wyrenderuje się za chwilę, ma już widzieć nową sesję.
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
      },
    },
  });
  await supabase.auth.getClaims();

  const response = NextResponse.next({ request });
  for (const { name, value, options } of newCookies) response.cookies.set(name, value, options);
  for (const [name, value] of Object.entries(newHeaders)) response.headers.set(name, value);
  return response;
}

export const config = {
  // Wszystko poza plikami statycznymi
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|grafika/).*)"],
};
