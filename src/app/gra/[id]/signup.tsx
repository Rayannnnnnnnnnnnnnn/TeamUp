"use client";
// "use client", bo arkusz otwiera się w przeglądarce, prosi Supabase o kod i odlicza 2 minuty.
// O tym, czy osoba trafi na Listę Gry, decyduje tylko serwer (actions.ts).

import { IconCalendar, IconCheck, IconCoins, IconMapPin, type Icon } from "@tabler/icons-react";
import { unstable_rethrow, useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { sendCode } from "@/components/auth/code-step";
import { Ball } from "@/components/game/ball";
import { Button } from "@/components/ui/button";
import { SheetStep, SheetWindow } from "@/components/ui/sheet";
import { RESEND_SECONDS } from "@/lib/auth/pending-login";
import { refusalMessages, timeUpMessage } from "@/lib/signup/messages";
import type { Refusal } from "@/lib/signup/rules";
import {
  closeTimeUp,
  forgetSignup,
  markTimeUpShown,
  parseSavedSignup,
  readSavedSignup,
  saveSignup,
  subscribeSavedSignup,
  type SignupValues,
} from "@/lib/signup/saved-signup";
import { cancelHold, confirmSignup, signUp, type SignupResult } from "./actions";
import { SignupCode } from "./signup-code";
import { SignupForm, type SignupErrors } from "./signup-form";

export type Hold = SignupValues & {
  secondsLeft: number;
  /** Odróżnia kolejne trzymane miejsca */
  expiresAt: string;
};

type SignupProps = {
  gameId: string;
  /** Dokąd można się zapisać; null, gdy zapis nie jest możliwy */
  target: "roster" | "waitlist" | null;
  /** guest: niezalogowana, nameless: po kodzie, ale bez Konta, player: z Kontem */
  viewer: "guest" | "nameless" | "player";
  hold: Hold | null;
  /** Trzymane miejsce wygasło (SG-05) */
  expired: boolean;
  /** Termin i miejsce Gry do okna po zapisie */
  when: { day: string; hours: string };
  where: { name: string | null; address: string };
  cashAllowed: boolean;
  multisportPrice: number | null;
};

const FORM_ID = "zapis";
const FAILED = "Nie udało się zapisać. Sprawdź połączenie i spróbuj ponownie.";
const EMPTY: SignupValues = { name: "", email: "", paymentMethod: "blik", hasMultisport: false };

/** values: to, co osoba wysłała; null przed pierwszym wysłaniem */
type FormState = { values: SignupValues | null; errors: SignupErrors };

// Godzina w telefonie bywa przestawiona, więc serwer podaje, ile sekund zostało, a odliczamy od teraz.
const startTimer = (hold: Hold) => ({ expiresAt: hold.expiresAt, end: Date.now() + hold.secondsLeft * 1000 });

/** Przycisk na piłce i arkusz zapisu: SG-03 (dane), SG-04 (kod) albo okno z wynikiem. */
export function Signup({ gameId, target, viewer, hold, expired, when, where, cashAllowed, multisportPrice }: SignupProps) {
  const router = useRouter();
  // Po powrocie z poczty i odświeżeniu strony arkusz z kodem otwiera się sam.
  const [open, setOpen] = useState(hold !== null);
  const [outcome, setOutcome] = useState<"joined" | Exclude<Refusal, "expired"> | null>(null);
  const [emailChanged, setEmailChanged] = useState(false);
  const lastCode = useRef<{ email: string; at: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const verifying = useRef(false);
  // Ref działa od razu, więc drugie szybkie kliknięcie nie wyśle formularza jeszcze raz.
  const submitting = useRef(false);

  const [timer, setTimer] = useState(() => hold && startTimer(hold));
  if (hold && timer?.expiresAt !== hold.expiresAt) setTimer(startTimer(hold));

  // Wpisane dane przeżywają odświeżenie strony, dopóki trwa zapis albo widać, że czas minął.
  const saved = parseSavedSignup(useSyncExternalStore(subscribeSavedSignup, () => readSavedSignup(gameId), () => null));
  const isTimeUp = expired && saved !== null && !saved.timeUpSeen;
  useEffect(() => {
    if (hold) saveSignup(gameId, hold);
    else if (!expired) forgetSignup(gameId);
  }, [gameId, hold, expired]);
  useEffect(() => {
    if (isTimeUp) markTimeUpShown(gameId);
  }, [gameId, isTimeUp]);

  const [form, submit, sending] = useActionState(
    async (_previous: FormState, formData: FormData): Promise<FormState> => {
      const values = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        paymentMethod: formData.get("paymentMethod") === "cash" ? ("cash" as const) : ("blik" as const),
        hasMultisport: formData.has("hasMultisport"),
      };
      try {
        const result = await signUp(gameId, formData);
        if (result.status === "invalid") return { values, errors: result.errors };
        if (result.status === "failed") return { values, errors: { form: FAILED } };
        showOutcome(result);
        if (result.status !== "held") return { values, errors: {} };

        // Miejsce już czeka, więc teraz kod. Ten sprzed chwili nadal działa, więc nie wysyłamy drugiego.
        const email = values.email.trim();
        if (lastCode.current?.email === email && Date.now() - lastCode.current.at < RESEND_SECONDS * 1000) return { values, errors: {} };
        const error = await sendCode(email);
        if (!error) {
          lastCode.current = { email, at: Date.now() };
          return { values, errors: {} };
        }
        await cancelHold(gameId);
        return { values, errors: { email: error } };
      } catch (error) {
        unstable_rethrow(error);
        return { values, errors: { form: FAILED } };
      } finally {
        submitting.current = false;
      }
    },
    { values: null, errors: {} },
  );

  const [, changeEmail, releasing] = useActionState(async () => {
    setEmailChanged(true);
    try {
      await cancelHold(gameId);
    } catch (error) {
      // Bez połączenia zostaje krok z kodem, a miejsce i tak zwolni się po 2 minutach.
      unstable_rethrow(error);
    }
  }, undefined);

  function showOutcome(result: SignupResult) {
    if (result.status === "joined") setOutcome("joined");
    // Odmowę „expired” widać po odświeżonej stronie (isTimeUp).
    if (result.status === "refused" && result.reason !== "expired") setOutcome(result.reason);
  }

  // Gdy formularz wysyła kod, miejsce jest już trzymane, ale krok z kodem ma się pokazać dopiero po wysłaniu.
  const showCode = hold !== null && !sending;
  const canSignUp = target === "roster";
  const isMessage = outcome !== null || isTimeUp;

  function closeMessage(nextOpen = false) {
    if (isTimeUp) closeTimeUp(gameId);
    setOutcome(null);
    setOpen(nextOpen);
    // Komunikat na stronie jest na samej górze.
    if (!nextOpen) window.scrollTo({ top: 0 });
  }

  let step: ReactNode;
  if (outcome === "joined") {
    step = (
      <SheetStep
        key="message"
        icon={{ Icon: IconCheck, tone: "done" }}
        title="Miejsce jest Twoje"
        description={
          // 6 px nad opisem daje karta, a 10 px tutaj: razem 16 px, tyle co między wierszami.
          <span className="flex flex-col gap-4 pt-2.5 type-secondary">
            <Row Icon={IconCalendar}><Strong>{when.day}</Strong>, {when.hours}</Row>
            <Row Icon={IconMapPin}>
              {where.name && <Strong>{where.name}</Strong>}
              {where.name && where.address && ", "}
              {where.address}
            </Row>
            <Row Icon={IconCoins}>Kwotę i sposób zapłaty masz na Stronie Gry.</Row>
          </span>
        }
        footer={<Button onClick={() => closeMessage()}>Przejdź do Gry</Button>}
      />
    );
  } else if (outcome !== null || isTimeUp) {
    const message = outcome !== null ? refusalMessages[outcome] : timeUpMessage(canSignUp);
    step = (
      <SheetStep
        key="message"
        icon={message.icon}
        title={message.title}
        description={message.text}
        footer={
          outcome === null && canSignUp ? (
            <Button onClick={() => closeMessage(true)}>Zapisz się ponownie</Button>
          ) : (
            <Button onClick={() => closeMessage()}>Rozumiem</Button>
          )
        }
      />
    );
  } else if (showCode && timer) {
    step = (
      <SignupCode
        key={timer.expiresAt}
        email={hold.email}
        end={timer.end}
        busyRef={verifying}
        releasing={releasing}
        onChangeEmail={() => startTransition(changeEmail)}
        onVerified={async () => {
          const result = await confirmSignup(gameId);
          showOutcome(result);
          return result.status === "failed" ? { error: "Kod jest dobry, ale nie udało się zapisać. Spróbuj ponownie." } : undefined;
        }}
      />
    );
  } else {
    step = (
      <SheetStep
        key="form"
        title="Zapisz się na Grę"
        footer={
          <Button type="submit" form={FORM_ID} disabled={sending}>
            {viewer === "guest" ? (sending ? "Wysyłam kod…" : "Dalej") : sending ? "Zapisuję…" : "Zapisz się"}
          </Button>
        }
      >
        <SignupForm
          id={FORM_ID}
          action={(formData) => {
            if (submitting.current) return;
            submitting.current = true;
            submit(formData);
          }}
          values={form.values ?? hold ?? saved?.values ?? EMPTY}
          errors={form.errors}
          viewer={viewer}
          focusEmail={emailChanged}
          cashAllowed={cashAllowed}
          multisportPrice={multisportPrice}
        />
      </SheetStep>
    );
  }

  return (
    <>
      <Ball>
        {showCode ? (
          <Button ref={button} onClick={() => setOpen(true)}>Potwierdź zapis</Button>
        ) : canSignUp ? (
          <Button ref={button} onClick={() => setOpen(true)}>{expired ? "Zapisz się ponownie" : "Zapisz się"}</Button>
        ) : (
          // Zapis na Listę rezerwową powstanie w osobnym zadaniu.
          target === "waitlist" && <Button>Zapisz się na Listę rezerwową</Button>
        )}
      </Ball>

      {hold && timer && (
        <TimeUp
          key={timer.expiresAt}
          end={timer.end}
          paused={verifying}
          onTimeUp={() => startTransition(() => router.refresh())}
        />
      )}

      <SheetWindow
        open={isMessage || (open && (showCode || canSignUp || sending))}
        onOpenChange={(next) => {
          if (isMessage) closeMessage();
          else if (!sending) setOpen(next);
        }}
        described={isMessage || showCode}
        returnFocusRef={button}
      >
        {step}
      </SheetWindow>
    </>
  );
}

/** Wiersz okna po zapisie. Same <span>, bo opis okna (Dialog.Description) to akapit. */
function Row({ Icon, children }: { Icon: Icon; children: ReactNode }) {
  return (
    <span className="flex gap-2.5">
      <Icon aria-hidden size={18} className="mt-px shrink-0 text-text-muted" />
      <span className="min-w-0">{children}</span>
    </span>
  );
}

const Strong = ({ children }: { children: ReactNode }) => <span className="font-semibold text-text">{children}</span>;

type TimeUpProps = { end: number; paused: { current: boolean }; onTimeUp: () => void };

/** Po 2 minutach odświeża stronę, także przy zamkniętym arkuszu. Czeka, gdy kod właśnie się sprawdza. */
function TimeUp({ end, paused, onTimeUp }: TimeUpProps) {
  const check = useEffectEvent(() => {
    if (Date.now() < end || paused.current) return false;
    onTimeUp();
    return true;
  });
  useEffect(() => {
    const interval = setInterval(() => {
      if (check()) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return null;
}
