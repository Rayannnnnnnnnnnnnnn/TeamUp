"use client";
// "use client", bo formularz zapamiętuje krok w przeglądarce i sam prosi Supabase o kod (code-step.tsx).
// O Koncie i powrocie decyduje potem serwer (login-view.tsx).

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CodeStepFields, sendCode, useCodeStep } from "@/components/auth/code-step";
import { Button } from "@/components/ui/button";
import { revealError } from "@/components/ui/reveal-error";
import { TextField } from "@/components/ui/text-field";
import { checkEmail } from "@/lib/auth/inputs";
import {
  clearPendingLogin,
  forgetSavedLogin,
  parsePendingLogin,
  readPendingLogin,
  savePendingLogin,
  subscribePendingLogin,
} from "@/lib/auth/pending-login";
import { finishLogin } from "./actions";
import { LoginCard } from "./login-card";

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
      const error = await sendCode(email.value);
      if (!error) savePendingLogin({ email: email.value, sentAt: Date.now() });
      return { email: typed, error };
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
  const step = useCodeStep({
    email,
    // Serwer wybiera, co dalej: imię albo powrót. Do tego czasu ten krok zostaje na ekranie z „Loguję…”.
    onVerified() {
      forgetSavedLogin();
      return finishLogin(returnTo);
    },
    onSent: () => savePendingLogin({ email, sentAt: Date.now() }),
  });

  return (
    <form action={step.submit} noValidate className="contents">
      <LoginCard
        title="Wpisz kod z e-maila"
        description={<p>Wysłaliśmy 6-cyfrowy kod na <span className="font-semibold text-text">{email}</span>.</p>}
        returnTo={returnTo}
        footer={
          <Button type="submit" disabled={step.verifying || step.resending}>{step.verifying ? "Loguję…" : "Potwierdź"}</Button>
        }
      >
        <CodeStepFields
          step={step}
          sentAt={sentAt}
          onChangeEmail={onChangeEmail}
          hint="Nie widzisz wiadomości? Sprawdź też folder ze spamem."
        />
      </LoginCard>
    </form>
  );
}
