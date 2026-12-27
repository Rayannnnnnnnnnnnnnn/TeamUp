// Bez "use client": sam wygląd arkusza, bez zachowania. Używają go okno Sheet (sheet.tsx)
// i zwykła strona /logowanie, więc styl arkusza jest w jednym miejscu.
import Image from "next/image";
import type { ReactNode } from "react";

/** Układ arkusza: piłka w tle, karta, a pod nią przycisk. Miejsce na ekranie ustala ten, kto go używa. */
export const sheetClasses =
  "mx-auto flex w-full max-w-[430px] flex-col gap-3.5 px-4 pt-10 pb-[max(--spacing(5),env(safe-area-inset-bottom))]";

/** Przycisk albo link X w rogu karty */
export const sheetCloseClasses = "flex size-touch-min shrink-0 cursor-pointer items-center justify-center rounded-md";

/** Wysoka piłka za kartą. Rodzic musi mieć pozycję inną niż static. */
export function SheetBall() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0">
      <Image src="/grafika/pilka-arkusz-ciemna.svg" alt="" width={390} height={560} loading="eager" className="h-auto w-full" />
      {/* Przyciemnia piłkę pod kartą; kształt to okrąg piłki z pliku SVG (promień 600 px) w procentach */}
      <div className="absolute inset-0 bg-linear-to-b from-bg/10 to-bg/40 to-40% [clip-path:ellipse(153.85%_107.14%_at_50%_107.14%)]" />
    </div>
  );
}

type SheetCardProps = {
  /** Nagłówek (h1, h2, Dialog.Title); wygląd nadaje karta */
  title: ReactNode;
  /** Element z klasami sheetCloseClasses i ikoną X */
  close: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Przycisk główny: stoi na piłce, pod kartą */
  footer?: ReactNode;
  /** Wysokość karty; domyślnie karta kurczy się i przewija w środku */
  className?: string;
};

/** Szklana karta z tytułem i X oraz przycisk pod nią. */
export function SheetCard({ title, close, description, children, footer, className = "min-h-0" }: SheetCardProps) {
  return (
    <>
      <div className={`relative flex flex-col ${className}`}>
        {/* Szkło to osobna warstwa pod treścią: na iOS (WebKit) rozmycie tła na elemencie, który sam się przewija, bywa zawodne. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl bg-glass-card shadow-sheet backdrop-blur-sheet backdrop-saturate-140"
        />
        <div className="relative flex min-h-0 grow flex-col overflow-y-auto rounded-xl px-4 pt-4.5 pb-4">
          <div className="-mt-1.5 -mr-1.5 flex items-center justify-between gap-3">
            <div className="type-section">{title}</div>
            {close}
          </div>
          {description && <div className="mt-1.5 type-body-sm wrap-anywhere text-text-secondary">{description}</div>}
          {children}
        </div>
      </div>
      {footer && <div className="relative flex gap-3">{footer}</div>}
    </>
  );
}
