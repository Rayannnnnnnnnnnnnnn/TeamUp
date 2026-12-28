"use client";
// "use client", bo arkusz reaguje w przeglądarce: otwiera się i zamyka, trzyma fokus w środku,
// słucha Esc i blokuje przewijanie strony. Robi to Radix (kod na podstawie shadcn/ui „sheet”).
// Treść i przyciski w środku nadal mogą być komponentami serwera. Wygląd: sheet-surface.tsx.

import { IconX } from "@tabler/icons-react";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { ballImage, SheetBall, SheetCard, sheetClasses, sheetCloseClasses, type SheetIcon } from "./sheet-surface";

type SheetWindowProps = {
  /** Jeden SheetStep. Podmiana kroku zmienia tylko treść karty, a okno i fokus zostają na miejscu. */
  children: ReactNode;
  /** Czy obecny krok ma description */
  described?: boolean;
  /** Przycisk otwierający. Bez niego arkuszem steruje rodzic przez open i onOpenChange. */
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Dokąd wraca fokus po zamknięciu. Potrzebne, gdy krok sam ustawia fokus w polu (autoFocus) albo arkusz
   * otwiera się razem ze stroną: wtedy okno nie wie, co je otworzyło.
   */
  returnFocusRef?: RefObject<HTMLElement | null>;
};

/** Samo okno arkusza, do treści w kilku krokach (np. SG-03 → SG-04). Do jednego kroku wystarczy Sheet. */
export function SheetWindow({ children, described = false, trigger, open, onOpenChange, returnFocusRef }: SheetWindowProps) {
  // Radix oddaje fokus tylko do swojego przycisku otwierającego. Zapamiętujemy element sami,
  // żeby po zamknięciu fokus wrócił także wtedy, gdy arkusz otworzył rodzic.
  const opener = useRef<HTMLElement | null>(null);

  // Grafika piłki ma być gotowa, zanim arkusz pierwszy raz wyjedzie.
  useEffect(() => {
    new Image().src = ballImage;
  }, []);

  // Arkusz zjeżdża jeszcze chwilę po zamknięciu i ma wtedy pokazywać ostatni krok, a nie następny.
  const isClosing = open === false;
  const [lastStep, setLastStep] = useState(children);
  if (!isClosing && lastStep !== children) setLastStep(children);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay backdrop-blur-[6px]" />
        <Dialog.Content
          {...(described ? {} : { "aria-describedby": undefined })}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            (returnFocusRef?.current ?? opener.current)?.focus();
          }}
          className={`fixed inset-x-0 bottom-0 z-50 max-h-dvh data-[state=closed]:animate-sheet-out data-[state=open]:animate-sheet-in ${sheetClasses}`}
        >
          <SheetBall />
          {isClosing ? lastStep : children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type SheetStepProps = {
  /** Ikona w kółku nad tytułem, w oknach z wynikiem */
  icon?: SheetIcon;
  title: string;
  /** Krótki tekst pod tytułem, czytany po otwarciu */
  description?: ReactNode;
  children?: ReactNode;
  /** Przycisk główny: stoi na piłce, pod kartą */
  footer?: ReactNode;
};

/** Karta z tytułem i X oraz przycisk pod nią. Działa tylko w SheetWindow. */
export function SheetStep({ icon, title, description, children, footer }: SheetStepProps) {
  return (
    <SheetCard
      icon={icon}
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
  );
}

type SheetProps = SheetStepProps & Pick<SheetWindowProps, "trigger" | "open" | "onOpenChange">;

export function Sheet({ trigger, open, onOpenChange, ...step }: SheetProps) {
  return (
    <SheetWindow trigger={trigger} open={open} onOpenChange={onOpenChange} described={Boolean(step.description)}>
      <SheetStep {...step} />
    </SheetWindow>
  );
}
