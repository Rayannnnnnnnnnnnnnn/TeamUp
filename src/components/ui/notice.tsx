// Bez "use client": tylko wyświetla komunikat.
import type { Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";

type NoticeProps = {
  Icon: Icon;
  /** problem: ikona w kolorze accent, np. przy odwołanej Grze */
  tone?: "neutral" | "problem";
  title: string;
  children?: ReactNode;
};

/** Komunikat o stanie, najwyżej jeden na ekran, pod banerem. */
export function Notice({ Icon, tone = "neutral", title, children }: NoticeProps) {
  return (
    <div className="flex items-start gap-3.5">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-field ${tone === "problem" ? "text-accent" : "text-text-muted"}`}
      >
        <Icon aria-hidden size={20} />
      </span>
      <div className="min-w-0 pt-px">
        <h2 className="type-notice">{title}</h2>
        {children && <p className="mt-1 type-secondary wrap-anywhere text-text-secondary">{children}</p>}
      </div>
    </div>
  );
}
