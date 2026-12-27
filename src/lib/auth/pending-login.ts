// Zapamiętany krok logowania: na jaki e-mail i kiedy wysłaliśmy kod (samego kodu nie zapisujemy).
// Dzięki temu po wyjściu do poczty i odświeżeniu strony wraca krok z kodem i to samo odliczanie.

export type PendingLogin = { email: string; sentAt: number };

const KEY = "teamup-logowanie";
const KEEP_MS = 60 * 60 * 1000;
/** Co ile sekund można poprosić o kolejny kod, przy logowaniu i zapisie. Supabase musi mieć ustawione tyle samo albo mniej. */
export const RESEND_SECONDS = 30;

export function parsePendingLogin(raw: string | null): PendingLogin | null {
  if (!raw) return null;
  try {
    const { email, sentAt } = JSON.parse(raw);
    return typeof email === "string" && typeof sentAt === "number" ? { email, sentAt } : null;
  } catch {
    return null;
  }
}

/** Ile sekund do „Wyślij kod ponownie”; 0 = można wysłać. */
export function secondsToResend(sentAt: number, now: number): number {
  const left = Math.ceil(RESEND_SECONDS - (now - sentAt) / 1000);
  return Math.min(Math.max(left, 0), RESEND_SECONDS);
}

// Kopia w pamięci strony: gdy sessionStorage jest niedostępne (np. zablokowane w przeglądarce),
// logowanie działa dalej, tylko odświeżenie cofa do e-maila.
let memory: string | null = null;
const listeners = new Set<() => void>();

function write(raw: string | null) {
  memory = raw;
  try {
    if (raw === null) sessionStorage.removeItem(KEY);
    else sessionStorage.setItem(KEY, raw);
  } catch {
    // Zostaje sama pamięć strony
  }
}

/** Zapis jako tekst albo null, gdy go nie ma, jest uszkodzony lub ma ponad godzinę (wtedy go kasuje). */
export function readPendingLogin(): string | null {
  try {
    memory ??= sessionStorage.getItem(KEY);
  } catch {
    // Jak wyżej
  }
  const raw = memory;
  if (raw === null) return null;

  const pending = parsePendingLogin(raw);
  const age = pending ? Date.now() - pending.sentAt : -1;
  if (age >= 0 && age < KEEP_MS) return raw;
  write(null);
  return null;
}

export function savePendingLogin(pending: PendingLogin) {
  write(JSON.stringify(pending));
  listeners.forEach((listener) => listener());
}

export function clearPendingLogin() {
  write(null);
  listeners.forEach((listener) => listener());
}

/**
 * Po dobrym kodzie: kasuje zapis w przeglądarce, ale nie rusza kopii w pamięci strony. Krok z kodem
 * zostaje więc na ekranie, aż serwer przyśle następny; kopia znika razem z krokiem.
 */
export function forgetSavedLogin() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nic tam nie zapisaliśmy
  }
}

/** Dla useSyncExternalStore: woła listener po zmianie i co pół minuty, żeby zauważyć upływ godziny. */
export function subscribePendingLogin(listener: () => void) {
  listeners.add(listener);
  const timer = setInterval(listener, 30_000);
  return () => {
    listeners.delete(listener);
    clearInterval(timer);
    // Formularz zniknął z ekranu; gdy wróci, przeczyta sessionStorage od nowa.
    if (listeners.size === 0) memory = null;
  };
}
