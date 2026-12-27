"use client";
// "use client", bo o kod prosi i sprawdza go sama przeglądarka, bezpośrednio w Supabase Auth
// (R5, decyzja 149). O Koncie i powrocie decyduje potem serwer (login-view.tsx).

import { startTransition, useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { CodeField } from "@/components/ui/code-field";
import { revealError } from "@/components/ui/reveal-error";
import { TextField } from "@/components/ui/text-field";
import { decideCode, type SentCode } from "@/lib/auth/code-submit";
import { checkEmail, CODE_LENGTH } from "@/lib/auth/inputs";
import { sendCodeError, verifyCodeError } from "@/lib/auth/messages";
import {
  clearPendingLogin,
  forgetSavedLogin,
  parsePendingLogin,
  readPendingLogin,
  savePendingLogin,
  secondsToResend,
  subscribePendingLogin,
} from "@/lib/auth/pending-login";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { finishLogin } from "./actions";
import { LoginCard } from "./login-card";

// Kod błędu Supabase dla złego i wygasłego kodu
const REJECTED = "otp_expired";

/** Wysyła kod i zapamiętuje krok. Zwraca treść błędu albo undefined. Nie zdradza, czy e-mail ma Konto. */
async function sendCode(email: string): Promise<string | undefined> {
  try {
    const { error } = await createSupabaseBrowserClient().auth.signInWithOtp({ email });
    if (error) return sendCodeError(error.code);
  } catch {
    return sendCodeError(undefined);
  }
  savePendingLogin({ email, sentAt: Date.now() });
}

export function LoginForm({ returnTo }: { returnTo: string }) {
  // Zapamiętany krok żyje poza Reactem (sessionStorage), dlatego czyta go useSyncExternalStore.
  // Na serwerze go nie ma, więc pierwszy HTML to zawsze krok z e-mailem.
  const pendingLogin = parsePendingLogin(useSyncExternalStore(subscribePendingLogin, readPendingLogin, () => null));
  const [emailChanged, setEmailChanged] = useState(false);

  if (!pendingLogin) return <EmailStep returnTo={returnTo} autoFocus={emailChanged} />;
  return (
    <CodeStep
      returnTo={returnTo}
      email={pendingLogin.email}
      sentAt={pendingLogin.sentAt}
      onChangeEmail={() => {
        setEmailChanged(true);
        clearPendingLogin();
      }}
    />
  );
}

/** LG-01 */
function EmailStep({ returnTo, autoFocus }: { returnTo: string; autoFocus: boolean }) {
  type EmailState = { email: string; error?: string };
  const [state, submit, pending] = useActionState(
    async (_previous: EmailState, formData: FormData): Promise<EmailState> => {
      const typed = String(formData.get("email") ?? "");
      const email = checkEmail(typed);
      if (email.error !== undefined) return { email: typed, error: email.error };
      return { email: typed, error: await sendCode(email.value) };
    },
    { email: "" },
  );
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) revealError(input.current);
  }, [state]);

  return (
    <form action={submit} noValidate className="contents">
      <LoginCard
        title="Zaloguj się"
        description={"Bez hasła. Na podany e-mail wyślemy kod z 6\u00a0cyfr."}
        returnTo={returnTo}
        footer={<Button type="submit" disabled={pending}>{pending ? "Wysyłam…" : "Wyślij kod"}</Button>}
      >
        <div className="mt-4">
          <TextField
            ref={input}
            label="E-mail"
            name="email"
            type="email"
            placeholder="adres e-mail"
            autoComplete="email"
            enterKeyHint="send"
            autoFocus={autoFocus}
            defaultValue={state.email}
            error={state.error}
          />
        </div>
      </LoginCard>
    </form>
  );
}

type CodeStepProps = { returnTo: string; email: string; sentAt: number; onChangeEmail: () => void };

/** LG-02 */
function CodeStep({ returnTo, email, sentAt, onChangeEmail }: CodeStepProps) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ error?: string; info?: string }>({});
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (message.error) revealError(input.current);
  }, [message]);

  // Refy, a nie stan: mają działać od razu, także między dwoma zdarzeniami, zanim React odświeży ekran.
  const busy = useRef(false);
  const lastSent = useRef<SentCode | null>(null);

  const [, logIn, loggingIn] = useActionState(async (_previous: void, token: string) => {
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
    forgetSavedLogin();
    // Sesja jest już w ciasteczkach, więc serwer wybiera, co dalej: imię albo powrót.
    // Do tego czasu ten krok zostaje na ekranie z przyciskiem „Loguję…”.
    const result = await finishLogin(returnTo);
    if (result) {
      busy.current = false;
      setMessage(result);
    }
  }, undefined);

  const [, resend, resending] = useActionState(async () => {
    const error = await sendCode(email);
    busy.current = false;
    if (error) return setMessage({ error });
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
      startTransition(() => logIn(token));
    }
  }

  // Wspólne dla pisania, wklejenia i podpowiedzi z klawiatury telefonu.
  function changeCode(next: string) {
    // W trakcie sprawdzania cyfry się nie zmieniają; siódma cyfra też niczego nie zmienia.
    if (busy.current || next === code) return;
    setCode(next);
    setMessage({});
    submitCode(next, true);
  }

  return (
    <form action={() => submitCode(code, false)} noValidate className="contents">
      <LoginCard
        title="Wpisz kod z e-maila"
        description={<p>Wysłaliśmy 6-cyfrowy kod na <span className="font-semibold text-text">{email}</span>.</p>}
        returnTo={returnTo}
        footer={<Button type="submit" disabled={loggingIn || resending}>{loggingIn ? "Loguję…" : "Potwierdź"}</Button>}
      >
        <div className="mt-4.5">
          <CodeField
            ref={input}
            // Czytnik ekranu uprzedza, że kod wyśle się bez przycisku (WCAG 3.2.2)
            label="Kod z e-maila, wyśle się sam po szóstej cyfrze"
            value={code}
            onChange={changeCode}
            error={message.error}
            autoFocus
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <ResendButton sentAt={sentAt} sending={resending || loggingIn} onResend={() => {
              if (busy.current) return;
              busy.current = true;
              startTransition(resend);
            }} />
          <Button variant="link" disabled={loggingIn} onClick={onChangeEmail}>Zmień e-mail</Button>
        </div>
        {/* Przy błędzie wskazówka znika, żeby karta nie rosła */}
        <p role="status" className="mt-1 type-helper text-text-muted">
          {!message.error && (message.info ?? "Nie widzisz wiadomości? Sprawdź też folder ze spamem.")}
        </p>
      </LoginCard>
    </form>
  );
}

function subscribeEverySecond(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

/** Osobny komponent, żeby co sekundę odświeżał się tylko ten przycisk, a nie cały formularz. */
function ResendButton({ sentAt, sending, onResend }: { sentAt: number; sending: boolean; onResend: () => void }) {
  // Liczone od chwili wysłania, a nie odejmowane co sekundę: odświeżenie strony niczego nie zmienia.
  const seconds = useSyncExternalStore(subscribeEverySecond, () => secondsToResend(sentAt, Date.now()), () => 60);
  return (
    <Button variant="link" className="tabular-nums" disabled={seconds > 0 || sending} onClick={onResend}>
      {seconds > 0 ? `Wyślij kod ponownie za ${seconds} s` : "Wyślij kod ponownie"}
    </Button>
  );
}
