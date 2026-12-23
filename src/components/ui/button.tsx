// Bez "use client": przycisk nie ma stanu. Obsługę kliknięcia (onClick) przekazuje komponent,
// który go używa, a w formularzu z Server Action nie jest ona potrzebna.
import type { ComponentProps } from "react";

// Krawędź przycisku głównego: 1,8 px od bieli do koralu. Maska zostawia z gradientu samą ramkę.
const primaryEdge =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-pill before:p-[1.8px] " +
  "before:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary-top)_90%,transparent)_0%,transparent_32%,transparent_48%,color-mix(in_srgb,var(--accent)_50%,transparent)_74%,color-mix(in_srgb,var(--accent)_75%,transparent)_100%)] " +
  "before:[mask:linear-gradient(black_0_0)_content-box_exclude,linear-gradient(black_0_0)]";

const variants = {
  /** Główny: jeden na ekran, na piłce */
  primary:
    `relative h-button-h w-full bg-primary px-6 type-button text-on-primary shadow-primary ${primaryEdge} ` +
    "disabled:bg-glass-fill disabled:bg-none disabled:text-text-muted disabled:shadow-none disabled:before:hidden",
  /** Szklane kółko obok głównego; sama ikona, więc wymaga aria-label */
  glass:
    "size-button-h shrink-0 bg-glass-fill text-on-banner shadow-glass-edge backdrop-blur-glass-btn backdrop-saturate-160 disabled:opacity-50",
  /** Tonalny: „Kopiuj link” */
  tonal: "h-field-h w-full bg-surface-field px-6 type-button-sm text-text disabled:opacity-50",
  /** Outline: działanie z konsekwencją, np. „Wypisz się” */
  outline: "h-field-h w-full border border-hairline px-6 type-button-sm text-text disabled:opacity-50",
  /** Mały wybrany: 40 px wysokości, ale niewidoczne ::after powiększa cel dotyku do ponad 44 px */
  selected:
    "relative h-10 border border-on-banner-muted/20 bg-selected px-3.5 type-secondary font-semibold text-on-banner shadow-glass-edge " +
    "after:absolute after:inset-x-0 after:-inset-y-1 disabled:opacity-50",
  /** Link: podkreślony */
  link: "min-h-touch-min type-body-sm font-semibold text-text underline underline-offset-3 disabled:opacity-50",
  /** Cichy: „Zgłoś Grę” */
  quiet: "min-h-touch-min type-secondary text-text-muted disabled:opacity-50",
} as const;

export type ButtonVariant = keyof typeof variants;

/** Te same klasy dla elementu, który wygląda jak przycisk, a jest linkiem (np. <Link>). */
export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill disabled:cursor-not-allowed ${variants[variant]} ${className}`;
}

type ButtonProps = ComponentProps<"button"> &
  // Przycisk z samą ikoną musi mieć nazwę dla czytnika ekranu: TypeScript tego pilnuje.
  ({ variant?: Exclude<ButtonVariant, "glass"> } | { variant: "glass"; "aria-label": string });

/** `className` służy tylko do układu (marginesy, pozycja), nie do zmiany wyglądu wariantu. */
export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
