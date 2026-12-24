import { describe, expect, test } from "vitest";
import { countSpots, isSignupOpen, type SpotSignup } from "./spots";

const now = new Date("2026-12-31T12:00:00Z");
const inOneMinute = new Date("2026-12-31T12:01:00Z");
const minuteAgo = new Date("2026-12-31T11:59:00Z");

const confirmed: SpotSignup = { status: "confirmed", expiresAt: null };

describe("Wolne miejsca", () => {
  test("bez Zapisów wolne są wszystkie miejsca", () => {
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups: [], now })).toEqual({ taken: 0, free: 12 });
  });

  test("WO-01-11: limit 12, Organizator gra: 11 wolnych miejsc", () => {
    expect(countSpots({ maxPlayers: 12, organizerPlays: true, signups: [], now })).toEqual({ taken: 1, free: 11 });
  });

  test("WO-05-4: Zapisy confirmed zajmują miejsca", () => {
    const signups = [confirmed, confirmed, confirmed];
    expect(countSpots({ maxPlayers: 12, organizerPlays: true, signups, now })).toEqual({ taken: 4, free: 8 });
  });

  test("WO-15-2: Zapis pending przed expires_at trzyma miejsce", () => {
    const signups: SpotSignup[] = [{ status: "pending", expiresAt: inOneMinute }];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now }).free).toBe(11);
  });

  test("WO-15-5: Zapis pending po expires_at zwalnia miejsce, także dokładnie w tej chwili", () => {
    const signups: SpotSignup[] = [
      { status: "pending", expiresAt: minuteAgo },
      { status: "pending", expiresAt: now },
    ];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now }).free).toBe(12);
  });

  test("Lista rezerwowa, wypisani i usunięci nie zajmują miejsc", () => {
    const signups: SpotSignup[] = [
      { status: "waitlist_pending", expiresAt: inOneMinute },
      { status: "waitlist_confirmed", expiresAt: null },
      { status: "withdrawn", expiresAt: null },
      { status: "removed", expiresAt: null },
    ];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now }).free).toBe(12);
  });

  test("liczba wolnych miejsc nie spada poniżej zera", () => {
    const signups = [confirmed, confirmed];
    expect(countSpots({ maxPlayers: 2, organizerPlays: true, signups, now })).toEqual({ taken: 3, free: 0 });
  });
});

describe("Możliwość zapisu", () => {
  const open = { status: "planned", startsAt: inOneMinute, freeSpots: 1, now } as const;

  test("WO-05-4: przed rozpoczęciem i z wolnym miejscem można się zapisać", () => {
    expect(isSignupOpen(open)).toBe(true);
  });

  test("nie można, gdy Gra jest pełna, odwołana albo rozpoczęta", () => {
    expect(isSignupOpen({ ...open, freeSpots: 0 })).toBe(false);
    expect(isSignupOpen({ ...open, status: "cancelled" })).toBe(false);
    expect(isSignupOpen({ ...open, startsAt: now })).toBe(false);
  });
});
