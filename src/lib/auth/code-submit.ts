import { CODE_LENGTH } from "./inputs";

/** Ostatnio wysłany kod; rejected: Supabase odpowiedział, że jest zły albo wygasł. */
export type SentCode = { code: string; rejected: boolean };

/**
 * Co zrobić z kodem: po zmianie w polu (auto) albo po „Potwierdź” (nie auto).
 * - send: wyślij do sprawdzenia
 * - rejected: ten kod już odrzucono, więc bez wysyłania pokaż błąd jeszcze raz
 * - incomplete: brakuje cyfr
 * - wait: nic nie rób
 */
export function decideCode(code: string, last: SentCode | null, auto: boolean): "send" | "rejected" | "incomplete" | "wait" {
  if (code.length < CODE_LENGTH) return auto ? "wait" : "incomplete";
  if (last?.code !== code) return "send";
  if (last.rejected) return "rejected";
  // Bez odpowiedzi (np. zerwane połączenie): sam się nie wyśle, ale „Potwierdź” może spróbować jeszcze raz.
  return auto ? "wait" : "send";
}
