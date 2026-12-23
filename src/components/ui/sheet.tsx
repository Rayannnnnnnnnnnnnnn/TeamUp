"use client";
// "use client", bo arkusz reaguje w przeglądarce: otwiera się i zamyka, trzyma fokus w środku,
// słucha Esc i blokuje przewijanie strony. Robi to Radix (kod na podstawie shadcn/ui „sheet”).
// Treść i przyciski w środku nadal mogą być komponentami serwera.

import { IconX } from "@tabler/icons-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, type ReactNode } from "react";

type SheetProps = {
  title: string;
  /** Krótki tekst pod tytułem, czytany po otwarciu */
  description?: ReactNode;
  children?: ReactNode;
  /** Przycisk główny: stoi na piłce, pod kartą */
  footer?: ReactNode;
  /** Przycisk otwierający. Bez niego arkuszem steruje rodzic przez open i onOpenChange. */
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Sheet({ title, description, children, footer, trigger, open, onOpenChange }: SheetProps) {
  // Radix oddaje fokus tylko do swojego przycisku otwierającego. Zapamiętujemy element sami,
  // żeby po zamknięciu fokus wrócił także wtedy, gdy arkusz otworzył rodzic.
  const opener = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay backdrop-blur-[6px]" />
        <Dialog.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-dvh w-full max-w-[430px] flex-col gap-3.5 px-4 pt-10 pb-[max(--spacing(5),env(safe-area-inset-bottom))]"
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0">
            <Image src="/grafika/pilka-arkusz-ciemna.svg" alt="" width={390} height={560} className="h-auto w-full" />
            {/* Przyciemnia piłkę pod kartą; kształt to okrąg piłki z pliku SVG (promień 600 px) w procentach */}
            <div className="absolute inset-0 bg-linear-to-b from-bg/10 to-bg/40 to-40% [clip-path:ellipse(153.85%_107.14%_at_50%_107.14%)]" />
          </div>
          <div className="relative flex min-h-0 flex-col">
            {/* Szkło to osobna warstwa pod treścią: na iOS (WebKit) rozmycie tła na elemencie, który sam się przewija, bywa zawodne. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-xl bg-glass-card shadow-sheet backdrop-blur-sheet backdrop-saturate-140"
            />
            <div className="relative flex min-h-0 flex-col overflow-y-auto rounded-xl px-4 pt-4.5 pb-4">
              <div className="-mt-1.5 -mr-1.5 flex items-center justify-between gap-3">
                <Dialog.Title className="type-section">{title}</Dialog.Title>
                <Dialog.Close
                  aria-label="Zamknij"
                  className="flex size-touch-min shrink-0 cursor-pointer items-center justify-center rounded-md"
                >
                  <IconX aria-hidden size={20} />
                </Dialog.Close>
              </div>
              {description && (
                <Dialog.Description className="mt-1.5 type-body-sm text-text-secondary">{description}</Dialog.Description>
              )}
              {children}
            </div>
          </div>
          {footer && <div className="relative flex gap-3">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
