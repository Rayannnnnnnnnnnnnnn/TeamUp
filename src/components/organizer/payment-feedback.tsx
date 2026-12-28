"use client";
// "use client", bo wysyła potwierdzenie na serwer i pokazuje komunikat z „Cofnij”. Otacza cały panel, a nie jeden
// wiersz: suwak znika razem ze zmianą statusu, a komunikat ma zostać.

import { IconCircleCheck, IconInfoCircle } from "@tabler/icons-react";
import { unstable_rethrow } from "next/navigation";
import { createContext, use, useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { confirmPaymentAction, undoPaymentAction } from "@/app/gra/[id]/organizer-actions";
import type { PaymentStatus } from "@/lib/payment-view";

/** Tyle z Wpłaty wystarcza do zmiany i do komunikatu */
type Target = { id: string; name: string; status: PaymentStatus };

type PaymentActions = {
  /** Id Wpłaty, która się właśnie zapisuje */
  busyId: string | null;
  confirm: (payment: Target) => Promise<void>;
  undo: (payment: Target) => Promise<void>;
};

const PaymentActionsContext = createContext<PaymentActions | null>(null);

export function usePaymentActions(): PaymentActions {
  const actions = use(PaymentActionsContext);
  if (!actions) throw new Error("usePaymentActions działa tylko wewnątrz PaymentFeedback");
  return actions;
}

type Message = { text: string; isError?: boolean; /** Wpłata, której dotyczy „Cofnij” */ undo?: Target };

const CHANGED = { text: "Status tej Wpłaty zmienił się w międzyczasie. Sprawdź listę.", isError: true };
const FAILED = { text: "Nie udało się zapisać. Spróbuj ponownie.", isError: true };
const VISIBLE_MS = 10_000;

/** Id przycisku w wierszu Gracza: tam wraca fokus, gdy znika suwak albo „Cofnij” */
export const paymentRowId = (paymentId: string) => `wplata-${paymentId}`;

export function PaymentFeedback({ gameId, children }: { gameId: string; children: ReactNode }) {
  const [message, setMessage] = useState<Message | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const running = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!message) return;
    let timeout = setTimeout(hide, VISIBLE_MS);
    function hide() {
      // Komunikat nie znika komuś, kto właśnie stoi na „Cofnij” klawiaturą albo czytnikiem ekranu.
      if (box.current?.contains(document.activeElement)) timeout = setTimeout(hide, 2000);
      else setMessage(null);
    }
    return () => clearTimeout(timeout);
  }, [message]);

  function run(payment: Target, action: typeof confirmPaymentAction, success: (newStatus: PaymentStatus) => Message) {
    return new Promise<void>((resolve) => {
      if (running.current) return resolve();
      running.current = true;
      setBusyId(payment.id);
      document.getElementById(paymentRowId(payment.id))?.focus({ preventScroll: true });

      startTransition(async () => {
        let next: Message = FAILED;
        try {
          const result = await action(gameId, payment.id, payment.status);
          if (result.status === "done") next = success(result.newStatus);
          if (result.status === "changed") next = CHANGED;
        } catch (error) {
          unstable_rethrow(error);
        } finally {
          running.current = false;
          resolve();
        }
        // Po await React nie wie już, że to ta sama zmiana, więc zaznaczamy to jeszcze raz.
        startTransition(() => setMessage(next));
      });
    });
  }

  const actions: PaymentActions = {
    busyId: isPending ? busyId : null,
    confirm: (payment) =>
      run(payment, confirmPaymentAction, (status) => ({
        text: `Wpłata potwierdzona${status === "to_refund" ? ", do zwrotu" : ""}: ${payment.name}`,
        undo: { ...payment, status },
      })),
    undo: (payment) => run(payment, undoPaymentAction, () => ({ text: `Potwierdzenie cofnięte: ${payment.name}` })),
  };
  const undoTarget = message?.undo;

  return (
    <PaymentActionsContext value={actions}>
      {children}
      {/* Element z role="status" jest na stronie od początku, bo czytnik ekranu ogłasza tylko zmianę jego treści */}
      <div ref={box} role="status" className="pointer-events-none fixed inset-x-0 top-topbar-h z-30 mx-auto max-w-[430px] px-4 pt-2">
        {message && (
          <div className="pointer-events-auto flex min-h-13 items-center gap-2.5 rounded-lg bg-surface-field/97 py-1 pr-1.5 pl-3.5 shadow-sheet">
            {message.isError ? (
              <IconInfoCircle aria-hidden size={20} className="shrink-0 text-accent" />
            ) : (
              <IconCircleCheck aria-hidden size={20} className="shrink-0 text-teal" />
            )}
            <p className="min-w-0 flex-1 py-1 type-body-sm font-semibold wrap-anywhere">{message.text}</p>
            {undoTarget && (
              <button
                type="button"
                disabled={isPending}
                onClick={() => actions.undo(undoTarget)}
                className="min-h-touch-min shrink-0 cursor-pointer rounded-md px-3 type-body-sm font-bold text-accent-text disabled:opacity-50"
              >
                Cofnij
              </button>
            )}
          </div>
        )}
      </div>
    </PaymentActionsContext>
  );
}
