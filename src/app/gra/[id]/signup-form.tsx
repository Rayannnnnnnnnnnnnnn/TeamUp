"use client";
// SG-03: dane do zapisu. Zalogowany z Kontem widzi tylko sposób płatności i kartę (WO-15-1).

import { IconAlertCircle } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { revealError } from "@/components/ui/reveal-error";
import { Segmented } from "@/components/ui/segmented";
import { TextField } from "@/components/ui/text-field";
import { formatMoney } from "@/lib/format";
import type { PaymentMethod } from "@/lib/signup/rules";

export type SignupFormState = {
  values: { name: string; email: string; paymentMethod: PaymentMethod; hasMultisport: boolean };
  errors: { name?: string; email?: string; form?: string };
};

type SignupFormProps = {
  id: string;
  action: (formData: FormData) => void;
  state: SignupFormState;
  viewer: "guest" | "nameless" | "player";
  /** Po „Zmień e-mail” fokus od razu w polu, które osoba chce poprawić */
  focusEmail: boolean;
  cashAllowed: boolean;
  multisportPrice: number | null;
};

export function SignupForm({ id, action, state: { values, errors }, viewer, focusEmail, cashAllowed, multisportPrice }: SignupFormProps) {
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (errors.name) revealError(name.current);
    else if (errors.email) revealError(email.current);
  }, [errors]);

  return (
    <form id={id} action={action} noValidate className="mt-4 flex flex-col gap-4">
      {viewer !== "player" && (
        <TextField
          ref={name}
          label="Imię"
          name="name"
          placeholder="imię albo ksywka"
          autoComplete="given-name"
          enterKeyHint={viewer === "guest" ? "next" : "done"}
          defaultValue={values.name}
          error={errors.name}
          helper="Tak zobaczą Cię inni Gracze na liście."
        />
      )}
      {viewer === "guest" && (
        <TextField
          ref={email}
          label="E-mail"
          name="email"
          type="email"
          placeholder="adres e-mail"
          autoComplete="email"
          enterKeyHint="send"
          autoFocus={focusEmail}
          defaultValue={values.email}
          error={errors.email}
          helper="Wyślemy kod, żeby potwierdzić zapis. Masz Konto? Wpisz ten sam e-mail."
        />
      )}
      {cashAllowed ? (
        <Segmented
          legend="Jak zapłacisz"
          name="paymentMethod"
          options={[
            { value: "blik", label: "BLIK" },
            { value: "cash", label: "Gotówka" },
          ]}
          defaultValue={values.paymentMethod}
        />
      ) : (
        <p className="type-body-sm text-text-secondary">Płacisz BLIK-iem, bezpośrednio Organizatorowi.</p>
      )}
      {multisportPrice !== null && (
        <Checkbox
          name="hasMultisport"
          label="Mam kartę Multisport"
          description={`Zapłacisz ${formatMoney(multisportPrice)}. Kartę pokażesz przy wejściu na obiekt.`}
          defaultChecked={values.hasMultisport}
        />
      )}
      {errors.form && (
        <p role="alert" className="flex gap-1.5 type-helper text-accent-text">
          <IconAlertCircle aria-hidden size={16} className="mt-0.5 shrink-0" />
          {errors.form}
        </p>
      )}
      {viewer === "guest" && (
        <p className="type-helper text-text-muted">
          Imię zobaczą Organizator i Gracze z listy, a e-mail posłuży do potwierdzenia zapisu i wiadomości o Grze.
        </p>
      )}
    </form>
  );
}
