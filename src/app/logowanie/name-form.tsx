"use client";
// "use client", bo po błędzie formularz pokazuje komunikat bez przeładowania strony.

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { revealError } from "@/components/ui/reveal-error";
import { TextField } from "@/components/ui/text-field";
import { createAccount, type NameState } from "./actions";
import { LoginCard } from "./login-card";

/** LG-03: imię, jedyne brakujące dane Konta. */
export function NameForm({ returnTo }: { returnTo: string }) {
  const [state, submit, pending] = useActionState<NameState, FormData>(createAccount, { name: "" });
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) revealError(input.current);
  }, [state]);

  return (
    <form action={submit} noValidate className="contents">
      <LoginCard
        title="Jak masz na imię?"
        description="E-mail potwierdzony. Zostało tylko imię i Konto gotowe."
        returnTo={returnTo}
        footer={<Button type="submit" disabled={pending}>{pending ? "Zakładam Konto…" : "Załóż Konto"}</Button>}
      >
        <input type="hidden" name="returnTo" value={returnTo} />
        <div className="mt-4">
          <TextField
            ref={input}
            label="Imię"
            name="name"
            placeholder="imię albo ksywka"
            autoComplete="given-name"
            enterKeyHint="done"
            autoFocus
            defaultValue={state.name}
            error={state.error}
            helper="Widzą je Organizator i Gracze z tej samej listy."
          />
        </div>
      </LoginCard>
    </form>
  );
}
