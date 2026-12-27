// Dane wpisane do zapisu, zapamiętane w tej karcie przeglądarki (sessionStorage), gdy serwer trzyma miejsce.
// Potrzebne, gdy telefon przeładuje stronę po wyjściu do poczty, a 2 minuty już minęły: formularz ma dalej
// te dane, a okno „Czas minął” pokazuje się tylko raz.
import type { PaymentMethod } from "./rules";

export type SignupValues = { name: string; email: string; paymentMethod: PaymentMethod; hasMultisport: boolean };
export type SavedSignup = { values: SignupValues; /** Okno „Czas minął” już było */ timeUpSeen: boolean };

const storageKey = (gameId: string) => `teamup-zapis-${gameId}`;

// Kopia w pamięci strony: działa także wtedy, gdy przeglądarka blokuje sessionStorage.
const memory = new Map<string, string | null>();
const listeners = new Set<() => void>();

function store(gameId: string, raw: string | null) {
  try {
    if (raw === null) sessionStorage.removeItem(storageKey(gameId));
    else sessionStorage.setItem(storageKey(gameId), raw);
  } catch {
    // Zostaje sama pamięć strony
  }
}

function write(gameId: string, raw: string | null) {
  store(gameId, raw);
  memory.set(gameId, raw);
  listeners.forEach((listener) => listener());
}

export function parseSavedSignup(raw: string | null): SavedSignup | null {
  try {
    const saved = raw === null ? null : JSON.parse(raw);
    return typeof saved?.values?.email === "string" ? saved : null;
  } catch {
    return null;
  }
}

/** Zapis jako tekst, bo useSyncExternalStore porównuje kolejne odczyty. */
export function readSavedSignup(gameId: string): string | null {
  if (!memory.has(gameId)) {
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem(storageKey(gameId));
    } catch {
      // Jak wyżej
    }
    memory.set(gameId, raw);
  }
  return memory.get(gameId) ?? null;
}

export function saveSignup(gameId: string, { name, email, paymentMethod, hasMultisport }: SignupValues) {
  write(gameId, JSON.stringify({ values: { name, email, paymentMethod, hasMultisport }, timeUpSeen: false } satisfies SavedSignup));
}

export function forgetSignup(gameId: string) {
  if (readSavedSignup(gameId) !== null) write(gameId, null);
}

/** Okno „Czas minął” jest na ekranie: po odświeżeniu już się nie pokaże, ale teraz jeszcze zostaje. */
export function markTimeUpShown(gameId: string) {
  store(gameId, seen(gameId));
}

/** Osoba zamknęła okno „Czas minął”. Wpisane dane zostają. */
export function closeTimeUp(gameId: string) {
  write(gameId, seen(gameId));
}

function seen(gameId: string) {
  const saved = parseSavedSignup(readSavedSignup(gameId));
  return saved && JSON.stringify({ ...saved, timeUpSeen: true });
}

export function subscribeSavedSignup(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    // Strona Gry zniknęła z ekranu; gdy wróci, przeczyta sessionStorage od nowa.
    if (listeners.size === 0) memory.clear();
  };
}
