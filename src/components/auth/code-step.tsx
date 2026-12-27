"use client";
// Wpisywanie kodu z e-maila, wspólne dla logowania (LG-02) i zapisu na Grę (SG-04).
// "use client", bo o kod prosi i sprawdza go sama przeglądarka, bezpośrednio w Supabase Auth (R5, decyzja 149).

import { unstable_rethrow } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { CodeField } from "@/components/ui/code-field";
import { revealError } from "@/components/ui/reveal-error";
import { decideCode, type SentCode } from "@/lib/auth/code-submit";
import { CODE_LENGTH } from "@/lib/auth/inputs";
import { sendCodeError, verifyCodeError } from "@/lib/auth/messages";
import { RESEND_SECONDS, secondsToResend } from "@/lib/auth/pending-login";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

// Kod błędu Supabase dla złego i wygasłego kodu
const REJECTED = "otp_expired";

/** Prosi Supabase o wysłanie kodu. Zwraca treść błędu albo undefined. Nie zdradza, czy e-mail ma Konto. */
export async function sendCode(email: string): Promise<string | undefined> {
  try {
    const { error } = await createSupabaseBrowserClient().auth.signInWithOtp({ email });
    if (error) return sendCodeError(error.code);
  } catch {
    return sendCodeError(undefined);
  }
}

type CodeStepInput = {
  email: string;
  /** Co dalej po dobrym kodzie: sesja jest już w ciasteczkach, więc decyduje serwer. Zwraca błąd albo nic. */
  onVerified: () => Promise<{ error: string } | undefined>;
  /** Supabase przyjął prośbę o nowy kod */
  onSent: () => void;
};

/** Stan i zachowanie kroku z kodem. Przycisk główny i kartę rysuje ten, kto go używa. */
export function useCodeStep({ email, onVerified, onSent }: CodeStepInput) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ error?: string; info?: string }>({});
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (message.error) revealError(input.current);
  }, [message]);

  // Refy, a nie stan: mają działać od razu, także między dwoma zdarzeniami, zanim React odświeży ekran.
  const busy = useRef(false);
  const lastSent = useRef<SentCode | null>(null);
  // Kod działa raz. Gdy po dobrym kodzie zawiedzie nasz serwer, „Potwierdź” powtarza już tylko krok serwera.
  const verified = useRef(false);

  const [, verify, verifying] = useActionState(async (_previous: void, token: string) => {
    if (!verified.current) {
      lastSent.current = { code: token, rejected: false };
      try {
        const { error } = await createSupabaseBrowserClient().auth.verifyOtp({ email, token, type: "email" });
        if (error) {
          lastSent.current.rejected = error.code === REJECTED;
          busy.current = false;
          return setMessage({ error: verifyCodeError(error.code) });
        }
      } catch {
        busy.current = false;
        return setMessage({ error: verifyCodeError(undefined) });
      }
      verified.current = true;
    }

    let result: { error: string } | undefined;
    try {
      result = await onVerified();
    } catch (error) {
      // Przekierowanie z Server Action też przychodzi jako wyjątek i należy do Next.
      unstable_rethrow(error);
      result = { error: "Kod jest dobry, ale nie udało się połączyć z TeamUp. Spróbuj ponownie." };
    }
    if (result) {
      busy.current = false;
      setMessage(result);
    }
  }, undefined);

  const [, send, resending] = useActionState(async () => {
    const error = await sendCode(email);
    busy.current = false;
    if (error) return setMessage({ error });
    onSent();
    lastSent.current = null;
    setCode("");
    setMessage({ info: "Wysłaliśmy nowy kod. Poprzedni już nie działa." });
    input.current?.focus();
  }, undefined);

  /** auto: po zmianie w polu; bez auto: „Potwierdź” albo Enter */
  function submitCode(token: string, auto: boolean) {
    if (busy.current) return;
    const decision = decideCode(token, lastSent.current, auto);
    if (decision === "incomplete") setMessage({ error: `Wpisz wszystkie ${CODE_LENGTH} cyfr.` });
    if (decision === "rejected") setMessage({ error: verifyCodeError(REJECTED) });
    if (decision === "send") {
      busy.current = true;
      startTransition(() => verify(token));
    }
  }

  return {
    code,
    message,
    input,
    busy,
    verifying,
    resending,
    submit: () => submitCode(code, false),
    // Wspólne dla pisania, wklejenia i podpowiedzi z klawiatury telefonu.
    changeCode(next: string) {
      // W trakcie sprawdzania cyfry się nie zmieniają; siódma cyfra też niczego nie zmienia.
      if (busy.current || next === code) return;
      setCode(next);
      setMessage({});
      submitCode(next, true);
    },
    resend() {
      if (busy.current) return;
      busy.current = true;
      startTransition(send);
    },
  };
}

type CodeStepFieldsProps = {
  step: Pick<ReturnType<typeof useCodeStep>, "code" | "message" | "input" | "verifying" | "resending" | "changeCode" | "resend">;
  /** Kiedy wysłaliśmy ostatni kod: od tej chwili liczy się czas do następnego */
  sentAt: number;
  onChangeEmail: () => void;
  /** Tekst pod spodem, gdy nie ma ważniejszego komunikatu */
  hint: ReactNode;
};

/** Pole na kod, „Wyślij kod ponownie” i „Zmień e-mail” */
export function CodeStepFields({ step, sentAt, onChangeEmail, hint }: CodeStepFieldsProps) {
  const { code, message, input, verifying, resending } = step;
  return (
    <>
      <div className="mt-4.5">
        <CodeField
          ref={input}
          // Czytnik ekranu uprzedza, że kod wyśle się bez przycisku (WCAG 3.2.2)
          label="Kod z e-maila, wyśle się sam po szóstej cyfrze"
          value={code}
          onChange={step.changeCode}
          error={message.error}
          autoFocus
        />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-5">
        <ResendButton sentAt={sentAt} sending={resending || verifying} onResend={step.resend} />
        <Button variant="link" disabled={verifying} onClick={onChangeEmail}>Zmień e-mail</Button>
      </div>
      {/* Przy błędzie wskazówka znika, żeby karta nie rosła */}
      <p role="status" className="mt-1 type-helper text-text-muted">
        {!message.error && (message.info ?? hint)}
      </p>
    </>
  );
}

function subscribeEverySecond(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

/** Sekundy do chwili `end`, odświeżane co sekundę. Liczone z zegara, więc uśpiona karta niczego nie psuje. */
export function useSecondsUntil(end: number): number {
  return useSyncExternalStore(subscribeEverySecond, () => Math.max(0, Math.ceil((end - Date.now()) / 1000)), () => 0);
}

/** Osobny komponent, żeby co sekundę odświeżał się tylko ten przycisk, a nie cały formularz. */
function ResendButton({ sentAt, sending, onResend }: { sentAt: number; sending: boolean; onResend: () => void }) {
  // Liczone od chwili wysłania, a nie odejmowane co sekundę: odświeżenie strony niczego nie zmienia.
  const seconds = useSyncExternalStore(subscribeEverySecond, () => secondsToResend(sentAt, Date.now()), () => RESEND_SECONDS);
  return (
    <Button variant="link" className="tabular-nums" disabled={seconds > 0 || sending} onClick={onResend}>
      {seconds > 0 ? `Wyślij kod ponownie za ${seconds} s` : "Wyślij kod ponownie"}
    </Button>
  );
}
