// Sprawdzanie tego, co osoba wpisuje przy logowaniu. Użyje ich też zapis na Grę (SG-03, SG-04).

export const CODE_LENGTH = 6;
const NAME_MAX = 40;

/** Same cyfry, najwyżej 6: „482 913” ze spacją to nadal dobry kod. */
export function cleanCode(text: string): string {
  return text.replace(/\D/g, "").slice(0, CODE_LENGTH);
}

type Checked = { value: string; error?: undefined } | { value?: undefined; error: string };

/** Tylko literówki widoczne od razu; czy adres istnieje, sprawdza dopiero kod. */
export function checkEmail(input: unknown): Checked {
  const value = typeof input === "string" ? input.trim() : "";
  if (!value) return { error: "Podaj e-mail." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { error: "Podaj pełny adres, np. kasia@poczta.pl" };
  return { value };
}

export function checkName(input: unknown): Checked {
  const value = typeof input === "string" ? input.trim().replace(/\s+/g, " ") : "";
  // Co najmniej jedna litera albo cyfra, żeby na Liście Gry nie było niewidocznego imienia.
  if (!/[\p{L}\p{N}]/u.test(value)) return { error: "Podaj imię albo ksywkę." };
  if ([...value].length > NAME_MAX) return { error: `Imię może mieć najwyżej ${NAME_MAX} znaków.` };
  return { value };
}
