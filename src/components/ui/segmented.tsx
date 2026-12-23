// Bez "use client": to zwykłe pola radio w <fieldset>. Przeglądarka sama pilnuje jednego wyboru
// i obsługi strzałkami, a formularz wysyła wartość pod nazwą `name`.
import type { ChangeEventHandler } from "react";

type SegmentedProps<Value extends string> = {
  /** Pytanie albo nazwa wyboru: widoczna nad opcjami i czytana przed nimi */
  legend: string;
  name: string;
  /** 2–3 opcje, etykiety po 1–2 słowa */
  options: readonly { value: Value; label: string }[];
  defaultValue?: Value;
  /** Tylko gdy wartością steruje komponent klienta (razem z onChange) */
  value?: Value;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
};

export function Segmented<Value extends string>({
  legend,
  name,
  options,
  defaultValue,
  value,
  onChange,
  disabled,
}: SegmentedProps<Value>) {
  return (
    <fieldset disabled={disabled} className="min-w-0 disabled:opacity-50">
      <legend className="mb-2 type-body-sm font-semibold">{legend}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-md border border-hairline bg-surface-field p-1">
        {options.map((option) => (
          // Pole radio wypełnia cały segment, więc klikalny jest cały i cały dostaje obrys fokusu.
          // size-full jest konieczne: samo inset-0 nie rozciąga pola input w przeglądarce na telefonie.
          <label key={option.value} className="relative flex min-h-touch-min cursor-pointer items-center justify-center px-1.5">
            <input
              type="radio"
              name={name}
              value={option.value}
              {...(value === undefined ? { defaultChecked: option.value === defaultValue } : { checked: option.value === value })}
              onChange={onChange}
              className="peer absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-sm border border-transparent checked:border-on-banner-muted/20 checked:bg-selected checked:shadow-glass-edge"
            />
            <span className="pointer-events-none relative type-body-sm font-medium text-text-secondary peer-checked:font-semibold peer-checked:text-on-banner">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
