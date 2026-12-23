// Bez "use client": to zwykły checkbox z role="switch". Stan trzyma przeglądarka, a formularz go wysyła.
import { useId, type ComponentProps } from "react";

type SwitchProps = Omit<ComponentProps<"input">, "type" | "role" | "className"> & {
  label: string;
  description?: string;
};

/** Cały wiersz jest etykietą, więc klikalny jest cały, nie tylko przełącznik. */
export function Switch({ label, description, ...props }: SwitchProps) {
  const id = useId();
  return (
    <label className="flex min-h-touch-min cursor-pointer items-center gap-4 has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <span className="flex-1">
        <span id={`${id}-nazwa`} className="block type-value">{label}</span>
        {description && (
          <span id={`${id}-opis`} className="mt-0.5 block type-secondary text-text-muted">{description}</span>
        )}
      </span>
      <input
        type="checkbox"
        role="switch"
        // Nazwą jest sam tytuł, a opis czytnik ekranu czyta osobno.
        aria-labelledby={`${id}-nazwa`}
        aria-describedby={description && `${id}-opis`}
        {...props}
        className={
          "h-8 w-13 shrink-0 cursor-[inherit] appearance-none rounded-pill bg-surface-field p-0.75 transition-colors checked:bg-teal " +
          "before:block before:size-6.5 before:rounded-pill before:bg-text-muted before:transition-transform " +
          "checked:before:translate-x-5 checked:before:bg-(--primary-top) checked:before:shadow-popover"
        }
      />
    </label>
  );
}
