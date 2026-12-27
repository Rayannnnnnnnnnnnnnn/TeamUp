"use client";
// "use client", bo pole czyści wklejony tekst i pokazuje bieżącą kratkę w trakcie pisania.

import { IconAlertCircle } from "@tabler/icons-react";
import { useId, type Ref } from "react";
import { cleanCode, CODE_LENGTH } from "@/lib/auth/inputs";

type CodeFieldProps = {
  /** Nazwa dla czytnika ekranu; na ekranie zastępuje ją tytuł */
  label: string;
  value: string;
  onChange: (code: string) => void;
  error?: string;
  autoFocus?: boolean;
  ref?: Ref<HTMLInputElement>;
};

/**
 * Kod z e-maila (SG-04, LG-02, DG-09). Wygląda jak 6 kratek, ale to jedno przezroczyste pole na nich:
 * dzięki temu wklejanie, podpowiedź kodu z klawiatury telefonu i czytnik ekranu działają same.
 */
export function CodeField({ label, value, onChange, error, autoFocus, ref }: CodeFieldProps) {
  const id = useId();
  const errorId = `${id}-opis`;
  const current = Math.min(value.length, CODE_LENGTH - 1);

  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className="group relative">
        <div aria-hidden className="flex justify-between gap-1.5">
          {Array.from({ length: CODE_LENGTH }, (_, index) => (
            <span
              key={index}
              className={
                "flex h-15 min-w-0 max-w-12 flex-1 items-center justify-center rounded-md bg-surface-field text-2xl font-semibold tabular-nums " +
                (error ? "border border-accent " : "border border-field-border ") +
                (index === current ? "group-focus-within:border-2 group-focus-within:border-accent" : "")
              }
            >
              {value[index]}
            </span>
          ))}
        </div>
        <input
          ref={ref}
          id={id}
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          enterKeyHint="done"
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          value={value}
          onChange={(event) => onChange(cleanCode(event.target.value))}
          onPaste={(event) => {
            // Cały wklejony kod zastępuje to, co było w polu, zamiast dopisać się na końcu.
            const pasted = cleanCode(event.clipboardData.getData("text"));
            if (pasted.length < CODE_LENGTH) return;
            event.preventDefault();
            onChange(pasted);
          }}
          onSelect={({ currentTarget: field }) => {
            // Kursora nie widać, więc zawsze stoi za ostatnią cyfrą, także po dotknięciu środka pola.
            const end = field.value.length;
            if (field.selectionStart === field.selectionEnd && field.selectionStart !== end) field.setSelectionRange(end, end);
          }}
          // Przezroczysty tekst zamiast opacity-0: przy opacity-0 iOS nie pokazuje menu „Wklej”.
          // Obrys fokusu zastępuje bieżąca kratka.
          className="absolute inset-0 w-full rounded-md bg-transparent bg-clip-text text-2xl text-transparent caret-transparent outline-none selection:bg-transparent autofill:[-webkit-text-fill-color:transparent]"
        />
      </div>
      {error && (
        <p id={errorId} className="mt-2 flex gap-1.5 type-helper text-accent-text">
          <IconAlertCircle aria-hidden size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
