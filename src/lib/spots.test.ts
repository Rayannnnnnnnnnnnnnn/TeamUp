import { describe, expect, test } from "vitest";
import { countRosterSpots, countSpots, listSpots, type SpotSignup } from "./spots";

const now = new Date("2026-12-31T12:00:00Z");
const inOneMinute = new Date("2026-12-31T12:01:00Z");
const minuteAgo = new Date("2026-12-31T11:59:00Z");

const confirmed: SpotSignup = { status: "confirmed", expiresAt: null };

describe("Wolne miejsca", () => {
  test("bez Zapisów wolne są wszystkie miejsca", () => {
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups: [], now })).toEqual({ taken: 0, free: 12, waitlist: 0, inProgress: 0 });
  });

  test("WO-01-11: limit 12, Organizator gra: 11 wolnych miejsc", () => {
    expect(countSpots({ maxPlayers: 12, organizerPlays: true, signups: [], now })).toEqual({ taken: 1, free: 11, waitlist: 0, inProgress: 0 });
  });

  test("WO-05-4: Zapisy confirmed zajmują miejsca", () => {
    const signups = [confirmed, confirmed, confirmed];
    expect(countSpots({ maxPlayers: 12, organizerPlays: true, signups, now })).toEqual({ taken: 4, free: 8, waitlist: 0, inProgress: 0 });
  });

  test("WO-15-2: Zapis pending przed expires_at trzyma miejsce", () => {
    const signups: SpotSignup[] = [{ status: "pending", expiresAt: inOneMinute }];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now })).toEqual({ taken: 1, free: 11, waitlist: 0, inProgress: 1 });
  });

  test("WO-15-5: Zapis pending po expires_at zwalnia miejsce, także dokładnie w tej chwili", () => {
    const signups: SpotSignup[] = [
      { status: "pending", expiresAt: minuteAgo },
      { status: "pending", expiresAt: now },
    ];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now }).free).toBe(12);
  });

  test("wypisani i usunięci nie zajmują miejsc", () => {
    const signups: SpotSignup[] = [
      { status: "withdrawn", expiresAt: null },
      { status: "removed", expiresAt: null },
    ];
    expect(countSpots({ maxPlayers: 12, organizerPlays: false, signups, now }).free).toBe(12);
  });

  test("liczba wolnych miejsc nie spada poniżej zera", () => {
    const signups = [confirmed, confirmed];
    expect(countSpots({ maxPlayers: 2, organizerPlays: true, signups, now })).toEqual({ taken: 3, free: 0, waitlist: 0, inProgress: 0 });
  });
});

describe("Lista rezerwowa", () => {
  test("SG-02: liczy waitlist_confirmed i waitlist_pending przed expires_at", () => {
    const signups: SpotSignup[] = [
      confirmed,
      { status: "waitlist_confirmed", expiresAt: null },
      { status: "waitlist_pending", expiresAt: inOneMinute },
      { status: "waitlist_pending", expiresAt: minuteAgo },
      { status: "withdrawn", expiresAt: null },
    ];
    expect(countSpots({ maxPlayers: 1, organizerPlays: false, signups, now })).toEqual({ taken: 1, free: 0, waitlist: 2, inProgress: 0 });
  });
});

describe("WO-16-6: puste miejsca należą się najpierw Liście rezerwowej", () => {
  const spots = (taken: number, waitlist: number) =>
    countSpots({
      maxPlayers: 12,
      organizerPlays: false,
      signups: [
        ...Array.from({ length: taken }, () => confirmed),
        ...Array.from({ length: waitlist }, (): SpotSignup => ({ status: "waitlist_confirmed", expiresAt: null })),
      ],
      now,
    });

  test("zajęte 11, rezerwa 1: miejsce jest dla rezerwowego", () => {
    expect(spots(11, 1)).toEqual({ taken: 12, free: 0, waitlist: 0, inProgress: 0 });
  });

  test("zajęte 11, rezerwa 2: jedna osoba zostaje na rezerwie", () => {
    expect(spots(11, 2)).toEqual({ taken: 12, free: 0, waitlist: 1, inProgress: 0 });
  });

  test("zajęte 9, rezerwa 1: dla nowych osób zostają 2 miejsca", () => {
    expect(spots(9, 1)).toEqual({ taken: 10, free: 2, waitlist: 0, inProgress: 0 });
  });
});

describe("Kółka na Liście Gry", () => {
  test("własne miejsce jest pierwsze, a kółek jest tyle, ile miejsc", () => {
    expect(listSpots({ taken: 3, free: 2, inProgress: 1, hasOwn: true })).toEqual(["own", "taken", "in_progress", "free", "free"]);
  });

  test("WO-15-2, WO-26-4: trzymane miejsce wygląda inaczej niż zajęte, także gdy jest jedyne", () => {
    expect(listSpots({ taken: 1, free: 1, inProgress: 1, hasOwn: false })).toEqual(["in_progress", "free"]);
  });

  test("Gra z jedną osobą: tylko własne kółko", () => {
    expect(listSpots({ taken: 1, free: 0, inProgress: 0, hasOwn: true })).toEqual(["own"]);
  });
});

describe("Liczby dla Gracza z Listy Gry", () => {
  const later = new Date(now.getTime() + 60_000);

  test("WO-26-4: osoby w trakcie zapisu dochodzą do liczby imion, a wygasłe nie", () => {
    const signups: SpotSignup[] = [
      { status: "confirmed", expiresAt: null },
      { status: "pending", expiresAt: later },
      { status: "pending", expiresAt: now },
    ];
    expect(countRosterSpots({ onRoster: 8, maxPlayers: 12, signups, now })).toEqual({ taken: 9, free: 3, waitlist: 0, inProgress: 1 });
  });

  test("licznik zgadza się z imionami także wtedy, gdy ktoś czeka na rezerwie na awans", () => {
    const signups: SpotSignup[] = [{ status: "waitlist_confirmed", expiresAt: null }];
    expect(countRosterSpots({ onRoster: 11, maxPlayers: 12, signups, now })).toEqual({ taken: 11, free: 1, waitlist: 1, inProgress: 0 });
  });
});
