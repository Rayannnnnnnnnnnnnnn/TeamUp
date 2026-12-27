/**
 * Po błędzie w polu: fokus wraca do pola, więc czytnik ekranu przeczyta komunikat, a strona przewija się,
 * jeśli komunikat pod polem jest zasłonięty (mały ekran z otwartą klawiaturą).
 */
export function revealError(input: HTMLInputElement | null) {
  if (!input) return;
  input.focus();
  const message = document.getElementById(input.getAttribute("aria-describedby") ?? "");
  message?.scrollIntoView({ block: "nearest" });
}
