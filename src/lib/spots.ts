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
  const isHeld = ({ expiresAt }: SpotSignup) => expiresAt !== null && expiresAt > now;
  const count = (condition: (signup: SpotSignup) => boolean) => signups.filter(condition).length;

  const taken =
    count((signup) => signup.status === "confirmed" || (signup.status === "pending" && isHeld(signup))) +
    (organizerPlays ? 1 : 0);
  const waitlist = count(
    (signup) => signup.status === "waitlist_confirmed" || (signup.status === "waitlist_pending" && isHeld(signup)),
  );

  return { taken, free: Math.max(0, maxPlayers - taken), waitlist };
}
