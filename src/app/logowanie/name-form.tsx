"use client";
// "use client", bo po błędzie formularz pokazuje komunikat bez przeładowania strony.

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { createAccount, type NameState } from "./actions";

/** LG-03: imię, jedyne brakujące dane Konta. */
export function NameForm({ returnTo }: { returnTo: string }) {
  const [state, submit, pending] = useActionState<NameState, FormData>(createAccount, { name: "" });
  const input = useRef<HTMLInputElement>(null);

  // Po błędzie fokus wraca do pola, więc czytnik ekranu przeczyta komunikat.
  useEffect(() => {
    if (state.error) input.current?.focus();
  }, [state]);

  return (
    <form action={submit} noValidate>
      <h1 className="type-title">Jak masz na imię?</h1>
      <p className="mt-2 mb-6 type-body-sm text-text-secondary">E-mail potwierdzony. Zostało tylko imię i Konto gotowe.</p>
      <input type="hidden" name="returnTo" value={returnTo} />
      <TextField
        ref={input}
        label="Imię"
        name="name"
        placeholder="imię albo ksywka"
        autoComplete="given-name"
        autoFocus
        defaultValue={state.name}
        error={state.error}
        helper="Widzą je Organizator i Gracze z tej samej listy."
      />
      <Button type="submit" className="mt-6" disabled={pending}>{pending ? "Zakładam Konto…" : "Załóż Konto"}</Button>
    </form>
  );
}
