"use client";
// "use client", bo o kod prosi i sprawdza go sama przeglądarka, bezpośrednio w Supabase Auth
// (R5, decyzja 149). O Koncie i powrocie decyduje potem serwer (login-view.tsx).

import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { CodeField } from "@/components/ui/code-field";
import { TextField } from "@/components/ui/text-field";
import { checkEmail, CODE_LENGTH } from "@/lib/auth/inputs";
import { sendCodeError, verifyCodeError } from "@/lib/auth/messages";
import {
  clearPendingLogin,
  parsePendingLogin,
  readPendingLogin,
  savePendingLogin,
  secondsToResend,
  subscribePendingLogin,
} from "@/lib/auth/pending-login";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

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

export function LoginForm() {
  // Zapamiętany krok żyje poza Reactem (sessionStorage), dlatego czyta go useSyncExternalStore.
  // Na serwerze go nie ma, więc pierwszy HTML to zawsze krok z e-mailem.
  const pendingLogin = parsePendingLogin(useSyncExternalStore(subscribePendingLogin, readPendingLogin, () => null));
  const [verified, setVerified] = useState(false);
  const [emailChanged, setEmailChanged] = useState(false);
  const [refreshing, startRefresh] = useTransition();
  const router = useRouter();

  function handleVerified() {
    setVerified(true);
    clearPendingLogin();
    // Sesja jest już w ciasteczkach: serwer renderuje stronę jeszcze raz i wybiera, co dalej.
    startRefresh(() => router.refresh());
  }

  if (verified && refreshing) return <p role="status" className="type-body">Kod się zgadza. Loguję…</p>;
  if (verified) {
    // Serwer nadal nie widzi sesji, więc ciasteczka się nie zapisały.
    return (
      <p role="alert" className="type-body">
        Nie udało się zalogować. Sprawdź, czy przeglądarka pozwala na pliki cookie, i odśwież stronę.
      </p>
    );
  }
  if (!pendingLogin) return <EmailStep autoFocus={emailChanged} />;
  return (
    <CodeStep
      email={pendingLogin.email}
      sentAt={pendingLogin.sentAt}
      onVerified={handleVerified}
      onChangeEmail={() => {
        setEmailChanged(true);
        clearPendingLogin();
      }}
    />
  );
}

/** LG-01 */
function EmailStep({ autoFocus }: { autoFocus: boolean }) {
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

  // Po błędzie fokus wraca do pola, więc czytnik ekranu przeczyta komunikat.
  useEffect(() => {
    if (state.error) input.current?.focus();
  }, [state]);

  return (
    <form action={submit} noValidate>
      <h1 className="type-title">Zaloguj się</h1>
      <p className="mt-2 mb-6 type-body-sm text-text-secondary">Bez hasła. Na podany e-mail wyślemy 6-cyfrowy kod.</p>
      <TextField
        ref={input}
        label="E-mail"
        name="email"
        type="email"
        placeholder="adres e-mail"
        autoComplete="email"
        autoFocus={autoFocus}
        defaultValue={state.email}
        error={state.error}
      />
      <Button type="submit" className="mt-6" disabled={pending}>{pending ? "Wysyłam…" : "Wyślij kod"}</Button>
    </form>
  );
}

type CodeStepProps = { email: string; sentAt: number; onVerified: () => void; onChangeEmail: () => void };

/** LG-02 */
function CodeStep({ email, sentAt, onVerified, onChangeEmail }: CodeStepProps) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ error?: string; info?: string }>({});
  const input = useRef<HTMLInputElement>(null);

  function showError(error: string) {
    setMessage({ error });
    input.current?.focus();
  }

  const [, verify, verifying] = useActionState(async () => {
    if (code.length < CODE_LENGTH) return showError(`Wpisz wszystkie ${CODE_LENGTH} cyfr.`);
    try {
      const { error } = await createSupabaseBrowserClient().auth.verifyOtp({ email, token: code, type: "email" });
      if (error) return showError(verifyCodeError(error.code));
    } catch {
      return showError(verifyCodeError(undefined));
    }
    startTransition(onVerified);
  }, undefined);

  const [, resend, resending] = useActionState(async () => {
    const error = await sendCode(email);
    if (error) return showError(error);
    setCode("");
    setMessage({ info: "Wysłaliśmy nowy kod. Poprzedni już nie działa." });
    input.current?.focus();
  }, undefined);

  return (
    <form action={verify} noValidate>
      <h1 className="type-title">Wpisz kod z e-maila</h1>
      <p className="mt-2 mb-6 type-body-sm wrap-anywhere text-text-secondary">
        Wysłaliśmy 6-cyfrowy kod na <span className="font-semibold text-text">{email}</span>.
      </p>
      <CodeField ref={input} label="Kod z e-maila" value={code} onChange={setCode} error={message.error} autoFocus />
      <div className="mt-2 flex flex-wrap gap-x-5">
        <ResendButton sentAt={sentAt} sending={resending} onResend={() => startTransition(resend)} />
        <Button variant="link" onClick={onChangeEmail}>Zmień e-mail</Button>
      </div>
      <p role="status" className="mt-1 type-helper text-text-muted">
        {message.info ?? "Nie widzisz wiadomości? Sprawdź też folder ze spamem."}
      </p>
      <Button type="submit" className="mt-6" disabled={verifying || resending}>{verifying ? "Sprawdzam…" : "Potwierdź"}</Button>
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
