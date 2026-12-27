"use server";
// Server Actions zapisu na Grę. Można je wywołać także spoza naszego formularza, więc niczemu, co przychodzi
// z przeglądarki, nie wierzą: osobę biorą z sesji, trzymane miejsce z ciasteczka, a resztę sprawdza baza.

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { errorCode } from "@/db/error-code";
import { getProfile } from "@/db/profiles";
import { holdSpot, joinRoster, releaseSpot, type Choices } from "@/db/signups";
import { checkEmail, checkName } from "@/lib/auth/inputs";
import { getSessionUser } from "@/lib/auth/session";
import type { Refusal } from "@/lib/signup/rules";
import { isUuid } from "@/lib/uuid";
import { HOLD_COOKIE, holdCookiePath } from "./hold-cookie";

// Dłużej niż 2 minuty: po powrocie z poczty strona ma jeszcze wiedzieć, że miejsce było trzymane (SG-05).
const COOKIE_SECONDS = 60 * 60;

export type SignupResult =
  | { status: "joined" | "held" }
  | { status: "refused"; reason: Refusal }
  | { status: "invalid"; errors: { name?: string; email?: string } }
  | { status: "failed" };

async function readHoldId() {
  return (await cookies()).get(HOLD_COOKIE)?.value ?? null;
}

async function forgetHold(gameId: string) {
  (await cookies()).delete({ name: HOLD_COOKIE, path: holdCookiePath(gameId) });
}

function readChoices(formData: FormData): Choices {
  return {
    paymentMethod: formData.get("paymentMethod") === "cash" ? "cash" : "blik",
    hasMultisport: formData.has("hasMultisport"),
  };
}

/** SG-03: zalogowaną osobę zapisuje od razu, a niezalogowanej trzyma miejsce, aż wpisze kod z e-maila. */
export async function signUp(gameId: string, formData: FormData): Promise<SignupResult> {
  if (!isUuid(gameId)) return { status: "refused", reason: "not_found" };
  const user = await getSessionUser();
  const choices = readChoices(formData);
  const holdId = await readHoldId();

  try {
    if (user) {
      const profile = await getProfile(user.id);
      // Imię jest potrzebne tylko komuś, kto potwierdził e-mail, ale nie ma jeszcze Konta.
      const name = profile ? null : checkName(formData.get("name"));
      if (name?.error !== undefined) return { status: "invalid", errors: { name: name.error } };
      return await finish(gameId, await joinRoster({ gameId, user, holdId, choices, name: name?.value ?? null }));
    }

    const name = checkName(formData.get("name"));
    const email = checkEmail(formData.get("email"));
    if (name.error !== undefined || email.error !== undefined) {
      return { status: "invalid", errors: { name: name.error, email: email.error } };
    }
    const result = await holdSpot(gameId, { ...choices, name: name.value, email: email.value }, holdId);
    if ("refusal" in result) return await finish(gameId, result);

    (await cookies()).set(HOLD_COOKIE, result.holdId, {
      path: holdCookiePath(gameId),
      maxAge: COOKIE_SECONDS,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    refresh();
    return { status: "held" };
  } catch (error) {
    return failed(error);
  }
}

/** SG-04, po dobrym kodzie: przeglądarka ma już sesję, a serwer sprawdza 2 minuty i zapisuje na Listę Gry. */
export async function confirmSignup(gameId: string): Promise<SignupResult> {
  if (!isUuid(gameId)) return { status: "refused", reason: "not_found" };
  const user = await getSessionUser();
  if (!user) return { status: "failed" };

  try {
    return await finish(gameId, await joinRoster({ gameId, user, holdId: await readHoldId(), choices: null, name: null }));
  } catch (error) {
    return failed(error);
  }
}

/** „Zmień e-mail” albo nieudana wysyłka kodu. Gdy baza zawiedzie, miejsce zwolni się samo po 2 minutach. */
export async function cancelHold(gameId: string) {
  const holdId = await readHoldId();
  if (!isUuid(gameId) || !isUuid(holdId)) return;
  try {
    await releaseSpot(gameId, holdId);
  } catch (error) {
    failed(error);
  }
  await forgetHold(gameId);
  refresh();
}

/** Strona renderuje się od nowa, bo zmienił się Zapis albo ktoś był szybszy. */
async function finish(gameId: string, result: { joined: true } | { refusal: Refusal }): Promise<SignupResult> {
  const refusal = "refusal" in result ? result.refusal : null;
  // Po upływie czasu ciasteczko zostaje: dzięki niemu strona pokaże SG-05.
  if (refusal !== "expired") await forgetHold(gameId);
  refresh();
  return refusal ? { status: "refused", reason: refusal } : { status: "joined" };
}

function failed(error: unknown): SignupResult {
  // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy albo dane osoby.
  console.error("Zapis na Grę: błąd bazy", errorCode(error));
  return { status: "failed" };
}
