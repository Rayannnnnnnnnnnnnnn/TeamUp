import { IconCheck, IconHourglass } from "@tabler/icons-react";
import type { PaymentStep } from "@/lib/payment-view";

const marks: Record<PaymentStep["look"], { className: string; label: string }> = {
  done: { className: "bg-teal text-on-banner", label: "Zrobione" },
  current: { className: "border-2 border-accent", label: "Teraz" },
  waiting: { className: "border-2 border-text-secondary text-text-secondary", label: "Czeka" },
  todo: { className: "border-2 border-hairline", label: "Później" },
};

/** Pionowe kroki Wpłaty. Znaczenie kółka czytnik ekranu dostaje słowem. */
export function PaymentSteps({ steps }: { steps: PaymentStep[] }) {
  return (
    <ol className="mt-1">
      {steps.map(({ look, title, text }, i) => {
        const isLast = i === steps.length - 1;
        return (
          <li key={title} className="flex gap-3.5">
            <div aria-hidden className="flex flex-col items-center">
              <span className={`flex size-6.5 shrink-0 items-center justify-center rounded-full ${marks[look].className}`}>
                {look === "done" && <IconCheck size={15} />}
                {look === "current" && <span className="size-2.5 rounded-full bg-accent" />}
                {look === "waiting" && <IconHourglass size={13} />}
              </span>
              {!isLast && <span className="my-1 min-h-3.5 w-0.5 flex-1 rounded-sm bg-hairline" />}
            </div>
            <div className={`min-w-0 pt-px ${isLast ? "" : "pb-4.5"}`}>
              <p className={`type-value tabular-nums ${look === "todo" ? "text-text-muted" : ""}`}>
                <span className="sr-only">{marks[look].label}: </span>
                {title}
              </p>
              {text && <p className="mt-0.5 type-secondary text-text-muted">{text}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
