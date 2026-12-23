// Bez "use client": to zwykły checkbox. Stan trzyma przeglądarka, a formularz go wysyła.
import { IconCheck } from "@tabler/icons-react";
import { useId, type ComponentProps } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "className"> & {
  label: string;
  description?: string;
};

/** Kwadrat ma 24 px, ale etykietą jest cały wiersz (min. 44 px), więc klikalny jest cały. */
export function Checkbox({ label, description, ...props }: CheckboxProps) {
  const id = useId();
  return (
    <label className="flex min-h-touch-min cursor-pointer items-start gap-3 py-2.5 has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <span className="relative size-6 shrink-0">
        <input
          type="checkbox"
          // Nazwą jest sam tytuł, a opis czytnik ekranu czyta osobno.
          aria-labelledby={`${id}-nazwa`}
          aria-describedby={description && `${id}-opis`}
          {...props}
          className="peer block size-6 cursor-[inherit] appearance-none rounded-[calc(var(--radius-md)/2)] border-2 border-text-muted checked:border-teal checked:bg-teal"
        />
        <IconCheck
          aria-hidden
          size={16}
          className="pointer-events-none invisible absolute inset-1 text-on-banner peer-checked:visible"
        />
      </span>
      <span className="flex-1">
        <span id={`${id}-nazwa`} className="block type-body">{label}</span>
        {description && (
          <span id={`${id}-opis`} className="mt-0.5 block type-helper text-text-muted">{description}</span>
        )}
      </span>
    </label>
  );
}
