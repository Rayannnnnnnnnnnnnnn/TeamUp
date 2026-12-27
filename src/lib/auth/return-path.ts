// Zmyślona domena: służy tylko do sprawdzenia, czy adres nie prowadzi poza TeamUp.
const BASE = "http://teamup.invalid";

/**
 * Dokąd wrócić po zalogowaniu. Adres pochodzi z paska przeglądarki (?wroc=…), więc ktoś mógłby
 * podsunąć w nim link do obcej strony. Przepuszczamy tylko ścieżki wewnątrz TeamUp, a resztę
 * zamieniamy na stronę główną.
 */
export function safeReturnPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";

  let url: URL;
  try {
    // Ten sam sposób czytania adresu co w przeglądarce: „/\” i tabulatory też wychodzą na jaw.
    url = new URL(value, BASE);
  } catch {
    return "/";
  }

  const path = url.pathname + url.search + url.hash;
  // „//” na początku oznacza obcą domenę; po uproszczeniu może powstać np. z „/.//obca.pl”.
  if (url.origin !== BASE || path.startsWith("//")) return "/";
  // Powrót na logowanie zapętliłby drogę.
  if (url.pathname === "/logowanie" || url.pathname.startsWith("/logowanie/")) return "/";
  return path;
}

/** Link do logowania, po którym osoba wróci na podaną ścieżkę. */
export function loginHref(returnTo: string): string {
  const path = safeReturnPath(returnTo);
  return path === "/" ? "/logowanie" : `/logowanie?wroc=${encodeURIComponent(path)}`;
}
