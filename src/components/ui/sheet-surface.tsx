// Bez "use client": sam wygląd arkusza, bez zachowania. Używają go okno Sheet (sheet.tsx)
// i zwykła strona /logowanie, więc styl arkusza jest w jednym miejscu.
import type { Icon } from "@tabler/icons-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { ScrollFade } from "./scroll-fade";

/** Układ arkusza: piłka w tle, karta, a pod nią przycisk. Miejsce na ekranie ustala ten, kto go używa. */
export const sheetClasses =
  "mx-auto flex w-full max-w-[430px] flex-col gap-3.5 px-4 pt-10 pb-[max(--spacing(5),env(safe-area-inset-bottom))]";

/** Przycisk albo link X w rogu karty */
export const sheetCloseClasses = "flex size-touch-min shrink-0 cursor-pointer items-center justify-center rounded-md";

export const ballImage = "/grafika/pilka-arkusz-ciemna.svg";

// Okrąg piłki z pliku SVG: średnica 1200 px przy grafice szerokiej na 390 px.
const ballCircle = "absolute top-0 left-1/2 aspect-square w-[calc(100%*1200/390)] -translate-x-1/2 rounded-full";

/**
 * Wysoka piłka za kartą, na całą wysokość arkusza. Rodzic musi mieć pozycję inną niż static.
 * Grafika kończy się na 560 px, a niżej widać okrąg pod nią w kolorze jej dolnej części. Przyciemnienie
 * to jedna warstwa na całości, więc nie ma łączenia. Gradient kończy się na 224 px z 1200 px średnicy.
 */
export function SheetBall() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`${ballCircle} bg-ball-base`} />
      <Image
        src={ballImage}
        alt=""
        width={390}
        height={560}
        loading="eager"
        className="absolute inset-x-0 top-0 h-auto w-full"
      />
      <div className={`${ballCircle} bg-linear-to-b from-bg/10 to-bg/40 to-[calc(100%*224/1200)]`} />
    </div>
  );
}

/** Ikona w kółku nad tytułem okna z wynikiem. done: udało się, problem: nie udało się, neutral: zwykła informacja */
export type SheetIcon = { Icon: Icon; tone: "done" | "neutral" | "problem" };

const iconTones: Record<SheetIcon["tone"], string> = {
  done: "bg-teal text-on-banner",
  neutral: "bg-surface-field text-text-muted",
  problem: "bg-accent/14 text-accent",
};

type SheetCardProps = {
  /** Z ikoną tytuł stoi pod nią, a X w jej rzędzie */
  icon?: SheetIcon;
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
export function SheetCard({ icon, title, close, description, children, footer, className = "min-h-0" }: SheetCardProps) {
  return (
    <>
      <div className={`relative flex flex-col ${className}`}>
        {/* Szkło to osobna warstwa pod treścią: na iOS (WebKit) rozmycie tła na elemencie, który sam się przewija, bywa zawodne. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl bg-glass-card shadow-sheet backdrop-blur-sheet backdrop-saturate-140"
        />
        <ScrollFade className="relative min-h-0 grow rounded-xl" contentClassName="px-4 pt-4.5 pb-4">
          {icon ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${iconTones[icon.tone]}`}>
                  <icon.Icon aria-hidden size={22} />
                </span>
                {/* X w tym samym miejscu co w karcie bez ikony, żeby nie skakał przy zmianie kroku */}
                <div className="-mt-1.5 -mr-1.5">{close}</div>
              </div>
              <div className="mt-3.5 type-section">{title}</div>
            </>
          ) : (
            <div className="-mt-1.5 -mr-1.5 flex items-center justify-between gap-3">
              <div className="type-section">{title}</div>
              {close}
            </div>
          )}
          {description && <div className="mt-1.5 type-body-sm wrap-anywhere text-text-secondary">{description}</div>}
          {children}
        </ScrollFade>
      </div>
      {footer && <div className="relative flex gap-3">{footer}</div>}
    </>
  );
}
