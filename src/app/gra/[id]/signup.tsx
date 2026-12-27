"use client";
// "use client", bo arkusz otwiera się w przeglądarce, prosi Supabase o kod i odlicza 2 minuty.
// O tym, czy osoba trafi na Listę Gry, decyduje tylko serwer (actions.ts).

import { unstable_rethrow, useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useEffectEvent, useRef, useState } from "react";
import { sendCode } from "@/components/auth/code-step";
import { Ball } from "@/components/game/ball";
import { Button } from "@/components/ui/button";
import { SheetStep, SheetWindow } from "@/components/ui/sheet";
import { refusalMessages } from "@/lib/signup/messages";
import type { PaymentMethod, Refusal } from "@/lib/signup/rules";
import { cancelHold, confirmSignup, signUp } from "./actions";
import { SignupCode } from "./signup-code";
import { SignupForm, type SignupFormState } from "./signup-form";

export type Hold = {
  name: string;
  email: string;
  paymentMethod: PaymentMethod;
  hasMultisport: boolean;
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
  expired: boolean;
  cashAllowed: boolean;
  multisportPrice: number | null;
};

const FORM_ID = "zapis";
const FAILED = "Nie udało się zapisać. Sprawdź połączenie i spróbuj ponownie.";
const RESEND_MS = 60_000;

// Godzina w telefonie bywa przestawiona, więc serwer podaje, ile sekund zostało, a odliczamy od teraz.
const startTimer = (hold: Hold) => ({ expiresAt: hold.expiresAt, end: Date.now() + hold.secondsLeft * 1000 });

/** Przycisk na piłce i arkusz zapisu: SG-03 (dane), SG-04 (kod) albo odmowa. */
export function Signup({ gameId, target, viewer, hold, expired, cashAllowed, multisportPrice }: SignupProps) {
  const router = useRouter();
  // Po powrocie z poczty i odświeżeniu strony arkusz z kodem otwiera się sam.
  const [open, setOpen] = useState(hold !== null);
  const [refusal, setRefusal] = useState<Exclude<Refusal, "expired"> | null>(null);
  const [emailChanged, setEmailChanged] = useState(false);
  const lastCode = useRef<{ email: string; at: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const verifying = useRef(false);
  // Ref działa od razu, więc drugie szybkie kliknięcie nie wyśle formularza jeszcze raz.
  const submitting = useRef(false);

  const [timer, setTimer] = useState(() => hold && startTimer(hold));
  if (hold && timer?.expiresAt !== hold.expiresAt) setTimer(startTimer(hold));

  const [form, submit, sending] = useActionState(
    async (_previous: SignupFormState, formData: FormData): Promise<SignupFormState> => {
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
        if (result.status === "joined") showPage();
        if (result.status === "refused") refuse(result.reason);
        if (result.status !== "held") return { values, errors: {} };

        // Miejsce już czeka, więc teraz kod. Ten sprzed chwili nadal działa, a Supabase i tak nie wyśle nowego przed minutą.
        const email = values.email.trim();
        if (lastCode.current?.email === email && Date.now() - lastCode.current.at < RESEND_MS) return { values, errors: {} };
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
    {
      values: hold ?? { name: "", email: "", paymentMethod: "blik", hasMultisport: false },
      errors: {},
    },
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

  /** Zamyka arkusz i pokazuje górę strony, bo tam jest komunikat: jesteś na Liście Gry albo czas minął. */
  function showPage() {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }

  function closeRefusal() {
    setRefusal(null);
    setOpen(false);
  }

  function refuse(reason: Refusal) {
    // O upływie czasu mówi strona pod arkuszem (SG-05).
    if (reason === "expired") showPage();
    else setRefusal(reason);
  }

  // Miejsce jest trzymane, jeszcze zanim kod wyjdzie, ale krok z kodem pokazujemy dopiero po wysłaniu.
  const showCode = hold !== null && !sending;
  const message = refusal && refusalMessages[refusal];

  return (
    <>
      <Ball>
        {showCode ? (
          <Button ref={button} onClick={() => setOpen(true)}>Potwierdź zapis</Button>
        ) : target === "roster" ? (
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
          onTimeUp={() =>
            startTransition(() => {
              showPage();
              router.refresh();
            })
          }
        />
      )}

      <SheetWindow
        open={message !== null || (open && (showCode || target === "roster" || sending))}
        onOpenChange={(next) => {
          if (message) closeRefusal();
          else if (!sending) setOpen(next);
        }}
        described={message !== null || showCode}
        returnFocusRef={button}
      >
        {message ? (
          <SheetStep title={message.title} description={message.text} footer={<Button onClick={closeRefusal}>Wróć do Gry</Button>} />
        ) : showCode && timer ? (
          <SignupCode
            key={timer.expiresAt}
            email={hold.email}
            end={timer.end}
            busyRef={verifying}
            releasing={releasing}
            onChangeEmail={() => startTransition(changeEmail)}
            onVerified={async () => {
              const result = await confirmSignup(gameId);
              if (result.status === "refused") refuse(result.reason);
              if (result.status === "joined") showPage();
              return result.status === "failed" ? { error: "Kod jest dobry, ale nie udało się zapisać. Spróbuj ponownie." } : undefined;
            }}
          />
        ) : (
          <SheetStep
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
              state={form}
              viewer={viewer}
              focusEmail={emailChanged}
              cashAllowed={cashAllowed}
              multisportPrice={multisportPrice}
            />
          </SheetStep>
        )}
      </SheetWindow>
    </>
  );
}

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
