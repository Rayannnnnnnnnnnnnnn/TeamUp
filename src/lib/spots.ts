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

type Spots = {
  taken: number;
  free: number;
  /** Liczba osób na Liście rezerwowej */
  waitlist: number;
};

/**
 * Zajęte i wolne miejsca w Grze oraz długość Listy rezerwowej. Miejsce zajmują: Organizator (gdy gra),
 * Zapisy confirmed oraz Zapisy pending, którym nie minął jeszcze czas na potwierdzenie.
 * Tak samo na Liście rezerwowej: waitlist_confirmed i waitlist_pending przed upływem czasu.
 */
export function countSpots({ maxPlayers, organizerPlays, signups, now }: SpotsInput): Spots {
  let taken = 0;
  let waitlist = 0;

  if (organizerPlays) {
    taken++;
  }

  for (const { status, expiresAt } of signups) {
    const isHeld = expiresAt !== null && expiresAt > now;

    if (status === "confirmed" || (status === "pending" && isHeld)) {
      taken++;
    }
    if (status === "waitlist_confirmed" || (status === "waitlist_pending" && isHeld)) {
      waitlist++;
    }
  }

  return { taken, free: Math.max(0, maxPlayers - taken), waitlist };
}
