// Bez "use client": wpisaną wartość trzyma samo pole w przeglądarce, a formularz ją wysyła.
// useId działa też na serwerze.
import { IconAlertCircle } from "@tabler/icons-react";
import { useId, type ComponentProps, type ReactNode } from "react";

type CommonProps = {
  label: string;
  /** Dopisuje „(opcjonalnie)” przy etykiecie */
  optional?: boolean;
  helper?: ReactNode;
  /** Treść błędu walidacji; zastępuje helper */
  error?: string;
};

type InputProps = CommonProps & { multiline?: false } & Omit<ComponentProps<"input">, "prefix"> & {
    /** Ikona po lewej (18 px) */
    icon?: ReactNode;
    /** Krótki tekst po lewej, np. „+48” */
    prefix?: string;
    /** Jednostka po prawej, np. „zł” */
    suffix?: string;
  };

type TextareaProps = CommonProps & { multiline: true } & ComponentProps<"textarea">;

const fieldClasses =
  "w-full rounded-md border border-field-border bg-surface-field px-4 type-body text-text " +
  "aria-invalid:border-accent aria-invalid:ring-3 aria-invalid:ring-accent/18 disabled:cursor-not-allowed disabled:opacity-50";

export function TextField(props: InputProps | TextareaProps) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  const messageId = `${id}-opis`;
  const suffixId = `${id}-jednostka`;

  const { label, optional, helper, error } = props;
  const message = error ?? helper;
  const suffix = props.multiline ? undefined : props.suffix;
  // Czytnik ekranu czyta przy polu także jednostkę oraz helper albo błąd.
  const describedBy = [suffix && suffixId, message && messageId].filter(Boolean).join(" ") || undefined;
  const a11y = { id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block type-body-sm font-semibold">
        {label}
        {optional && <span className="font-normal text-text-muted"> (opcjonalnie)</span>}
      </label>

      {props.multiline ? <Textarea {...props} a11y={a11y} /> : <Input {...props} a11y={a11y} suffixId={suffixId} />}

      {message && (
        <p id={messageId} className={`mt-2 type-helper ${error ? "flex gap-1.5 text-accent-text" : "text-text-muted"}`}>
          {error && <IconAlertCircle aria-hidden size={16} className="mt-0.5 shrink-0" />}
          {message}
        </p>
      )}
    </div>
  );
}

type A11yProps = { a11y: Pick<ComponentProps<"input">, "id" | "aria-invalid" | "aria-describedby"> };

// Funkcje niżej odkładają na bok własne propsy TextField, żeby do HTML trafiły tylko prawdziwe atrybuty.
function Input({ a11y, suffixId, icon, prefix, suffix, className = "", ...rest }: InputProps & A11yProps & { suffixId: string }) {
  const paddingLeft = icon ? "pl-11.5" : prefix ? "pl-15.5" : "";
  // Pole z jednostką to liczba: pogrubiona, cyfry równej szerokości.
  const suffixClasses = suffix ? "pr-12 font-semibold tabular-nums placeholder:font-normal" : "";
  return (
    <div className="relative">
      {(icon || prefix) && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-4 flex items-center type-body text-text-muted">
          {icon ?? <span className="text-text-secondary">{prefix}</span>}
        </span>
      )}
      <input
        {...inputAttributes(rest)}
        {...a11y}
        className={`h-field-h ${fieldClasses} ${paddingLeft} ${suffixClasses} ${className}`}
      />
      {suffix && (
        <span id={suffixId} className="pointer-events-none absolute inset-y-0 right-4 flex items-center type-body text-text-muted">
          {suffix}
        </span>
      )}
    </div>
  );
}

function Textarea({ a11y, className = "", rows = 3, ...rest }: TextareaProps & A11yProps) {
  return <textarea rows={rows} {...inputAttributes(rest)} {...a11y} className={`block resize-none py-3.5 ${fieldClasses} ${className}`} />;
}

function inputAttributes<T extends CommonProps & { multiline?: boolean }>(props: T) {
  const attributes: Partial<T> = { ...props };
  delete attributes.label;
  delete attributes.optional;
  delete attributes.helper;
  delete attributes.error;
  delete attributes.multiline;
  return attributes as Omit<T, keyof CommonProps | "multiline">;
}
