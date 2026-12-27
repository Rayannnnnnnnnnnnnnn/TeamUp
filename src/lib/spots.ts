import type { signupStatus } from "@/db/schema";

/** Tyle z Zapisu wystarcza do policzenia miejsc: bez imienia i e-maila. */
export type SpotSignup = {
  status: (typeof signupStatus.enumValues)[number];
  /** Koniec trzymania miejsca; ustawiony tylko w stanach tymczasowych */
  expiresAt: Date | null;
};

type SpotsInput = {
  /** Limit miejsc */
  maxPlayers: number;
  /** Czy Organizator gra: zajmuje wtedy miejsce bez Zapisu (decyzja 152) */
  organizerPlays: boolean;
  signups: SpotSignup[];
  now: Date;
};

export type Spots = {
  taken: number;
  /** Miejsca dla nowych osób */
  free: number;
  /** Liczba osób na Liście rezerwowej */
  waitlist: number;
  /** Ile z zajętych miejsc trzymamy dla osób w trakcie zapisu (WO-15-2) */
  inProgress: number;
};

/**
 * Zajęte i wolne miejsca w Grze oraz długość Listy rezerwowej. Miejsce zajmują: Organizator (gdy gra),
 * Zapisy confirmed oraz Zapisy pending, którym nie minął jeszcze czas na potwierdzenie.
 * Tak samo na Liście rezerwowej: waitlist_confirmed i waitlist_pending przed upływem czasu.
 *
 * Puste miejsca należą się najpierw Liście rezerwowej, a dopiero reszta nowym osobom. To sam rachunek,
 * w bazie nikt nie zmienia listy. Korzysta z niego i strona, i serwer przyjmujący zapis,
 * więc nowa osoba nie zajmie miejsca, którego strona jej nie pokazała.
 */
export function countSpots({ maxPlayers, organizerPlays, signups, now }: SpotsInput): Spots {
  let taken = 0;
  let waitlist = 0;
  let inProgress = 0;

  if (organizerPlays) {
    taken++;
  }

  for (const { status, expiresAt } of signups) {
    const isHeld = expiresAt !== null && expiresAt > now;

    if (status === "confirmed" || (status === "pending" && isHeld)) {
      taken++;
    }
    if (status === "pending" && isHeld) {
      inProgress++;
    }
    if (status === "waitlist_confirmed" || (status === "waitlist_pending" && isHeld)) {
      waitlist++;
    }
  }

  const movingUp = Math.min(Math.max(0, maxPlayers - taken), waitlist);
  taken += movingUp;
  waitlist -= movingUp;

  return { taken, free: Math.max(0, maxPlayers - taken), waitlist, inProgress };
}

type RosterSpotsInput = Omit<SpotsInput, "organizerPlays"> & {
  /** Ile osób jest na liście z imionami, razem z Organizatorem, który gra */
  onRoster: number;
};

/**
 * Te same liczby dla Gracza z Listy Gry: prawdziwy stan, bez oddawania pustych miejsc Liście rezerwowej.
 * Dzięki temu licznik zgadza się z imionami, które Gracz widzi pod spodem.
 */
export function countRosterSpots({ onRoster, maxPlayers, signups, now }: RosterSpotsInput): Spots {
  const isHeld = ({ expiresAt }: SpotSignup) => expiresAt !== null && expiresAt > now;
  const inProgress = signups.filter((signup) => signup.status === "pending" && isHeld(signup)).length;
  const waitlist = signups.filter(
    (signup) => signup.status === "waitlist_confirmed" || (signup.status === "waitlist_pending" && isHeld(signup)),
  ).length;
  const taken = onRoster + inProgress;
  return { taken, free: Math.max(0, maxPlayers - taken), waitlist, inProgress };
}

export type Spot = "own" | "taken" | "in_progress" | "free";

/** Kółka na Liście Gry, od lewej: miejsce oglądającej osoby, pozostałe zajęte, trzymane w trakcie zapisu, wolne. */
export function listSpots({ taken, free, inProgress, hasOwn }: Pick<Spots, "taken" | "free" | "inProgress"> & { hasOwn: boolean }): Spot[] {
  const others = Math.max(0, taken - inProgress - (hasOwn ? 1 : 0));
  return [
    ...(hasOwn ? (["own"] as const) : []),
    ...Array<Spot>(others).fill("taken"),
    ...Array<Spot>(inProgress).fill("in_progress"),
    ...Array<Spot>(free).fill("free"),
  ];
}
