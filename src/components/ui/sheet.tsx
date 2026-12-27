"use client";
// "use client", bo arkusz reaguje w przeglądarce: otwiera się i zamyka, trzyma fokus w środku,
// słucha Esc i blokuje przewijanie strony. Robi to Radix (kod na podstawie shadcn/ui „sheet”).
// Treść i przyciski w środku nadal mogą być komponentami serwera. Wygląd: sheet-surface.tsx.

import { IconX } from "@tabler/icons-react";
import { Dialog } from "radix-ui";
import { useRef, type ReactNode } from "react";
import { SheetBall, SheetCard, sheetClasses, sheetCloseClasses } from "./sheet-surface";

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
          className={`fixed inset-x-0 bottom-0 z-50 max-h-dvh ${sheetClasses}`}
        >
          <SheetBall />
          <SheetCard
            title={<Dialog.Title>{title}</Dialog.Title>}
            close={
              <Dialog.Close aria-label="Zamknij" className={sheetCloseClasses}>
                <IconX aria-hidden size={20} />
              </Dialog.Close>
            }
            description={description && <Dialog.Description>{description}</Dialog.Description>}
            footer={footer}
          >
            {children}
          </SheetCard>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
