/** Kod błędu bazy do logów. Treści nie logujemy: może zawierać adres bazy. */
export function errorCode(error: unknown): string {
  // Drizzle opakowuje błąd sterownika, więc kod bywa dopiero w `cause`.
  const source = error instanceof Error && error.cause ? error.cause : error;
  if (typeof source === "object" && source !== null && "code" in source) return String(source.code);
  return "nieznany";
}
