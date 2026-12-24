import type { gameStatus, signupStatus } from "@/db/schema";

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

/**
 * Zajęte i wolne miejsca w Grze. Miejsce zajmują: Organizator (gdy gra), Zapisy confirmed
 * oraz Zapisy pending, którym nie minął jeszcze czas na potwierdzenie.
 */
export function countSpots({ maxPlayers, organizerPlays, signups, now }: SpotsInput): { taken: number; free: number } {
  const takenBySignups = signups.filter(
    ({ status, expiresAt }) =>
      status === "confirmed" || (status === "pending" && expiresAt !== null && expiresAt > now),
  ).length;
  const taken = takenBySignups + (organizerPlays ? 1 : 0);

  return { taken, free: Math.max(0, maxPlayers - taken) };
}

type SignupOpenInput = {
  status: (typeof gameStatus.enumValues)[number];
  startsAt: Date;
  freeSpots: number;
  now: Date;
};

/** Czy pokazać „Zapisz się”: Gra nieodwołana, jeszcze się nie zaczęła i ma wolne miejsce. */
export function isSignupOpen({ status, startsAt, freeSpots, now }: SignupOpenInput): boolean {
  return status === "planned" && startsAt > now && freeSpots > 0;
}
