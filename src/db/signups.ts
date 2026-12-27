import "server-only";
import { and, eq, inArray, lte, ne } from "drizzle-orm";
import { getGameState } from "@/lib/game-state";
import { checkSignup, HOLD_SECONDS, type PaymentMethod, type Refusal } from "@/lib/signup/rules";
import { initialPrice } from "@/lib/price";
import { countSpots } from "@/lib/spots";
import { isUuid } from "@/lib/uuid";
import { db } from "./index";
import { games, payments, profiles, signups } from "./schema";

// Zajmowanie miejsc na Liście Gry. Każda zmiana to jedna transakcja (decyzja 16), która zaczyna od blokady
// wiersza Gry: kto przyjdzie w tej samej chwili, czeka i liczy miejsca dopiero po pierwszej osobie.

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Blokuje wiersz Gry do końca transakcji. null, gdy nie ma takiej Gry. */
async function lockGame(tx: Tx, gameId: string) {
  const [game] = await tx.select().from(games).where(eq(games.id, gameId)).for("update");
  return game ? { ...game, startsAt: new Date(game.startsAt), endsAt: new Date(game.endsAt) } : null;
}

/**
 * Blokuje Grę i usuwa jej wygasłe Zapisy tymczasowe (WO-15-5). Jedyne miejsce, w którym zwalnia się trzymane
 * miejsce: woła ją zapis i zadanie czasowe (tasks.ts), a awans z Listy rezerwowej dojdzie tutaj.
 */
export async function cleanUpGame(tx: Tx, gameId: string) {
  const game = await lockGame(tx, gameId);
  if (!game) return null;

  // Zegar czytamy po blokadzie: na blokadę mogliśmy czekać, a w tym czasie komuś minęły 2 minuty.
  const now = new Date();
  await tx
    .delete(signups)
    .where(
      and(
        eq(signups.gameId, gameId),
        inArray(signups.status, ["pending", "waitlist_pending"]),
        lte(signups.expiresAt, now.toISOString()),
      ),
    );
  return { game, now };
}

/** Oddaje trzymane miejsce: kończy jego czas, a resztę robi wspólne sprzątanie. */
async function release(tx: Tx, gameId: string, holdId: string) {
  await lockGame(tx, gameId);
  await tx
    .update(signups)
    .set({ expiresAt: new Date().toISOString() })
    .where(and(eq(signups.id, holdId), eq(signups.gameId, gameId), eq(signups.status, "pending")));
  await cleanUpGame(tx, gameId);
}

type Game = NonNullable<Awaited<ReturnType<typeof lockGame>>>;

async function countFreeSpots(tx: Tx, game: Game, now: Date) {
  const rows = await tx
    .select({ status: signups.status, expiresAt: signups.expiresAt })
    .from(signups)
    .where(eq(signups.gameId, game.id));
  return countSpots({
    ...game,
    signups: rows.map(({ status, expiresAt }) => ({ status, expiresAt: expiresAt ? new Date(expiresAt) : null })),
    now,
  }).free;
}

/** Trzymane miejsce o id z ciasteczka. Po cleanUpGame zostają tylko takie, którym czas nie minął. */
async function findHold(tx: Tx, gameId: string, holdId: string | null) {
  if (!isUuid(holdId)) return null;
  const [hold] = await tx
    .select()
    .from(signups)
    .where(and(eq(signups.id, holdId), eq(signups.gameId, gameId), eq(signups.status, "pending")));
  return hold ?? null;
}

export type Choices = { paymentMethod: PaymentMethod; hasMultisport: boolean };
export type Guest = Choices & { name: string; email: string };

/**
 * Niezalogowana osoba: trzyma dla niej miejsce przez 2 minuty (WO-15-2). holdId to id z ciasteczka; gdy osoba
 * ma już miejsce w tej Grze (np. kliknęła dwa razy), zmieniają się dane, a drugie miejsce nie powstaje.
 */
export async function holdSpot(gameId: string, guest: Guest, holdId: string | null): Promise<{ holdId: string } | { refusal: Refusal }> {
  return db.transaction(async (tx) => {
    const cleaned = await cleanUpGame(tx, gameId);
    if (!cleaned) return { refusal: "not_found" };
    const { game, now } = cleaned;

    const hold = await findHold(tx, gameId, holdId);
    const refusal = checkSignup({
      state: getGameState({ ...game, now }),
      free: await countFreeSpots(tx, game, now),
      cashAllowed: game.cashAllowed,
      paymentMethod: guest.paymentMethod,
      hasHold: hold !== null,
      // Czy ten e-mail jest już zapisany, powiemy dopiero po kodzie: inaczej każdy sprawdziłby cudzy adres.
      ownStatus: null,
      isOrganizer: false,
    });
    if (refusal) return { refusal };

    const values = {
      name: guest.name,
      email: guest.email.toLowerCase(),
      paymentMethod: guest.paymentMethod,
      hasMultisport: guest.hasMultisport && game.multisportPrice !== null,
      expiresAt: new Date(now.getTime() + HOLD_SECONDS * 1000).toISOString(),
    };
    if (hold) {
      await tx.update(signups).set(values).where(eq(signups.id, hold.id));
      return { holdId: hold.id };
    }
    const [created] = await tx
      .insert(signups)
      .values({ ...values, gameId, status: "pending" })
      .returning({ id: signups.id });
    return { holdId: created.id };
  });
}

/** „Zmień e-mail” albo nieudana wysyłka kodu: miejsce od razu wraca do puli. */
export async function releaseSpot(gameId: string, holdId: string) {
  await db.transaction((tx) => release(tx, gameId, holdId));
}

/** Id i e-mail ze sprawdzonej sesji, nigdy z danych od przeglądarki */
type SessionUser = { id: string; email: string };

type JoinInput = {
  gameId: string;
  user: SessionUser;
  /** Id trzymanego miejsca z ciasteczka */
  holdId: string | null;
  /** Wybory z formularza; null po kodzie z e-maila: wtedy obowiązują te z trzymanego miejsca */
  choices: Choices | null;
  /** Imię do nowego Konta. Gdy Konto już jest, zostaje jego imię. */
  name: string | null;
};

/**
 * Zapisuje zalogowaną osobę na Listę Gry: od razu (WO-15-1) albo po kodzie z e-maila (WO-15-3).
 * Konto (gdy go brak), Zapis i Wpłata powstają razem albo wcale.
 */
export async function joinRoster({ gameId, user, holdId, choices, name }: JoinInput): Promise<{ joined: true } | { refusal: Refusal }> {
  return db.transaction(async (tx) => {
    const cleaned = await cleanUpGame(tx, gameId);
    if (!cleaned) return { refusal: "not_found" };
    const { game, now } = cleaned;

    // Ciasteczko mówi, które miejsce trzyma ta przeglądarka, a e-mail z sesji, że to ta sama osoba.
    const found = await findHold(tx, gameId, holdId);
    const hold = found && found.email === user.email.toLowerCase() ? found : null;
    const [own] = await tx
      .select({ status: signups.status })
      .from(signups)
      .where(and(eq(signups.gameId, gameId), eq(signups.playerId, user.id), ne(signups.status, "withdrawn")));

    const chosen = choices ?? hold;
    const refusal =
      checkSignup({
        state: getGameState({ ...game, now }),
        // Po kodzie liczy się tylko trzymane miejsce; że wygasło, mówi linijka niżej.
        free: choices ? await countFreeSpots(tx, game, now) : Infinity,
        cashAllowed: game.cashAllowed,
        paymentMethod: chosen?.paymentMethod ?? "blik",
        hasHold: hold !== null,
        ownStatus: own?.status ?? null,
        isOrganizer: game.organizerId === user.id,
      }) ?? (chosen ? null : "expired");
    if (refusal || !chosen) {
      if (hold) await release(tx, gameId, hold.id);
      return { refusal: refusal ?? "expired" };
    }

    const newName = name ?? hold?.name;
    if (newName) await tx.insert(profiles).values({ id: user.id, name: newName }).onConflictDoNothing();

    const hasMultisport = chosen.hasMultisport && game.multisportPrice !== null;
    const values = {
      playerId: user.id,
      status: "confirmed" as const,
      paymentMethod: chosen.paymentMethod,
      hasMultisport,
      // Dane osoby w trakcie zapisu nie są już potrzebne: imię jest w Koncie, a e-mail w Supabase Auth.
      name: null,
      email: null,
      expiresAt: null,
    };
    const [signup] = hold
      ? await tx.update(signups).set(values).where(eq(signups.id, hold.id)).returning({ id: signups.id })
      : await tx.insert(signups).values({ ...values, gameId }).returning({ id: signups.id });

    await tx.insert(payments).values({ signupId: signup.id, amount: initialPrice(game, hasMultisport), status: "to_pay" });
    return { joined: true };
  });
}

/** Obecny stan Zapisu Gracza na tę Grę; null, gdy nie jest zapisany albo się wypisał. */
export async function getOwnStatus(gameId: string, playerId: string) {
  if (!isUuid(gameId)) return null;
  const [own] = await db
    .select({ status: signups.status })
    .from(signups)
    .where(and(eq(signups.gameId, gameId), eq(signups.playerId, playerId), ne(signups.status, "withdrawn")));
  return own?.status ?? null;
}

/** Trzymane miejsce tej przeglądarki, żeby po odświeżeniu wrócił krok z kodem. null, gdy go nie ma albo wygasło. */
export async function getHold(gameId: string, holdId: string, now: Date) {
  if (!isUuid(gameId) || !isUuid(holdId)) return null;
  const [hold] = await db
    .select({
      name: signups.name,
      email: signups.email,
      paymentMethod: signups.paymentMethod,
      hasMultisport: signups.hasMultisport,
      expiresAt: signups.expiresAt,
    })
    .from(signups)
    .where(and(eq(signups.id, holdId), eq(signups.gameId, gameId), eq(signups.status, "pending")));
  if (!hold?.email || !hold.expiresAt) return null;
  const expiresAt = new Date(hold.expiresAt);
  return expiresAt > now ? { ...hold, name: hold.name ?? "", email: hold.email, expiresAt } : null;
}
