"use client";
// "use client", bo wysyła potwierdzenie na serwer i pokazuje komunikat z „Cofnij”. Otacza cały panel, a nie jeden
// wiersz: suwak znika razem ze zmianą statusu, a komunikat ma zostać.

import { IconCircleCheck, IconInfoCircle } from "@tabler/icons-react";
import { unstable_rethrow } from "next/navigation";
import { createContext, startTransition, use, useEffect, useRef, useState, type ReactNode } from "react";
import { confirmPaymentAction, undoPaymentAction } from "@/app/gra/[id]/organizer-actions";
import type { PaymentStatus } from "@/lib/payment-view";

/** Tyle z Wpłaty wystarcza do zmiany i do komunikatu */
type Target = { id: string; name: string; status: PaymentStatus };

type PaymentActions = {
  /** Czy ta Wpłata się zapisuje albo czeka na swoją kolej */
  isBusy: (paymentId: string) => boolean;
  /** Błąd ostatniej zmiany tej Wpłaty, do pokazania w arkuszu */
  errorOf: (paymentId: string) => string | undefined;
  clearError: (paymentId: string) => void;
  /** Zwracają true, gdy zmiana się zapisała */
  confirm: (payment: Target) => Promise<boolean>;
  undo: (payment: Target) => Promise<boolean>;
};

const PaymentActionsContext = createContext<PaymentActions | null>(null);

export function usePaymentActions(): PaymentActions {
  const actions = use(PaymentActionsContext);
  if (!actions) throw new Error("usePaymentActions działa tylko wewnątrz PaymentFeedback");
  return actions;
}

type Message = {
  paymentId: string;
  text: string;
  isError?: boolean;
  /** Wpłata, której dotyczy „Cofnij” */
  undo?: Target;
};

/** Zmiana czekająca w kolejce */
type Job = {
  payment: Target;
  action: typeof confirmPaymentAction;
  success: (newStatus: PaymentStatus) => Omit<Message, "paymentId">;
  done: (isSaved: boolean) => void;
};

const VISIBLE_MS = 10_000;

/** Id przycisku w wierszu Gracza: tam wraca fokus, gdy znika suwak albo „Cofnij” */
export const paymentRowId = (paymentId: string) => `wplata-${paymentId}`;

export function PaymentFeedback({ gameId, children }: { gameId: string; children: ReactNode }) {
  // Pierwsza zmiana w kolejce właśnie się zapisuje, a następne czekają.
  const [queue, setQueue] = useState<Job[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Stan zmienia się dopiero przy następnym renderze, a drugie potwierdzenie tej samej Wpłaty odrzucamy od razu.
  const queuedIds = useRef(new Set<string>());
  const current = useRef<Job | null>(null);

  useEffect(() => {
    const job = queue[0];
    if (!job || current.current === job) return;
    current.current = job;
    const { payment } = job;

    startTransition(async () => {
      let message: Omit<Message, "paymentId"> = { text: `Nie udało się zapisać: ${payment.name}. Spróbuj ponownie.`, isError: true };
      try {
        const result = await job.action(gameId, payment.id, payment.status);
        if (result.status === "done") message = job.success(result.newStatus);
        if (result.status === "changed") {
          message = { text: `Status Wpłaty zmienił się w międzyczasie: ${payment.name}. Sprawdź listę.`, isError: true };
        }
      } catch (error) {
        unstable_rethrow(error);
      }
      queuedIds.current.delete(payment.id);
      job.done(!message.isError);
      // Po await React nie wie już, że to ta sama zmiana, więc zaznaczamy to jeszcze raz. Dzięki temu suwak
      // przestaje pokazywać „Potwierdzam…” dopiero razem z nowym statusem, a wtedy rusza następna zmiana.
      startTransition(() => {
        setQueue((jobs) => jobs.filter((other) => other !== job));
        // Udana zmiana innej Wpłaty nie zasłania błędu: Organizator musi się o nim dowiedzieć.
        setMessages((shown) => [
          ...shown.filter(({ paymentId, isError }) => isError && paymentId !== payment.id),
          { ...message, paymentId: payment.id },
        ]);
        if (message.isError) setErrors((all) => ({ ...all, [payment.id]: message.text }));
      });
    });
  }, [queue, gameId]);

  function clearError(paymentId: string) {
    setErrors((all) => Object.fromEntries(Object.entries(all).filter(([id]) => id !== paymentId)));
  }

  function enqueue(job: Omit<Job, "done">) {
    return new Promise<boolean>((resolve) => {
      const { id } = job.payment;
      if (queuedIds.current.has(id)) return resolve(false);
      queuedIds.current.add(id);
      clearError(id);
      setQueue((jobs) => [...jobs, { ...job, done: resolve }]);
    });
  }

  const actions: PaymentActions = {
    isBusy: (paymentId) => queue.some(({ payment }) => payment.id === paymentId),
    errorOf: (paymentId) => errors[paymentId],
    clearError,
    confirm: (payment) =>
      enqueue({
        payment,
        action: confirmPaymentAction,
        success: (status) => ({
          text: `Wpłata potwierdzona${status === "to_refund" ? ", do zwrotu" : ""}: ${payment.name}`,
          undo: { ...payment, status },
        }),
      }),
    undo: (payment) =>
      enqueue({ payment, action: undoPaymentAction, success: () => ({ text: `Potwierdzenie cofnięte: ${payment.name}` }) }),
  };

  return (
    <PaymentActionsContext value={actions}>
      {children}
      {/* Element z role="status" jest na stronie od początku, bo czytnik ekranu ogłasza tylko zmianę jego treści */}
      <div role="status" className="pointer-events-none fixed inset-x-0 top-topbar-h z-30 mx-auto flex max-w-[430px] flex-col gap-2 px-4 pt-2">
        {messages.map((message) => (
          <MessageBox
            key={message.paymentId}
            message={message}
            onHide={() => setMessages((shown) => shown.filter((other) => other !== message))}
          />
        ))}
      </div>
    </PaymentActionsContext>
  );
}

function MessageBox({ message, onHide }: { message: Message; onHide: () => void }) {
  const { isBusy, undo } = usePaymentActions();
  const box = useRef<HTMLDivElement>(null);
  const hide = useRef(onHide);
  useEffect(() => {
    hide.current = onHide;
  });

  useEffect(() => {
    let timeout = setTimeout(tryToHide, VISIBLE_MS);
    function tryToHide() {
      // Komunikat nie znika komuś, kto właśnie stoi na „Cofnij” klawiaturą albo czytnikiem ekranu.
      if (box.current?.contains(document.activeElement)) timeout = setTimeout(tryToHide, 2000);
      else hide.current();
    }
    return () => clearTimeout(timeout);
  }, [message]);

  const { text, isError, undo: target } = message;
  return (
    <div ref={box} className="pointer-events-auto flex min-h-13 items-center gap-2.5 rounded-lg bg-surface-field/97 py-1 pr-1.5 pl-3.5 shadow-sheet">
      {isError ? (
        <IconInfoCircle aria-hidden size={20} className="shrink-0 text-accent" />
      ) : (
        <IconCircleCheck aria-hidden size={20} className="shrink-0 text-teal" />
      )}
      <p className="min-w-0 flex-1 py-1 type-body-sm font-semibold wrap-anywhere">{text}</p>
      {target && (
        <button
          type="button"
          disabled={isBusy(target.id)}
          onClick={() => {
            // „Cofnij” zaraz zniknie, więc fokus przechodzi na wiersz Gracza.
            document.getElementById(paymentRowId(target.id))?.focus({ preventScroll: true });
            undo(target);
          }}
          className="min-h-touch-min shrink-0 cursor-pointer rounded-md px-3 type-body-sm font-bold text-accent-text disabled:opacity-50"
        >
          Cofnij
        </button>
      )}
    </div>
  );
}
