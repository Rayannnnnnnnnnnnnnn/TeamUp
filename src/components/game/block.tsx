import type { ReactNode } from "react";

/** Blok Strony Gry: stałe odstępy i przegródka pod spodem. Używa go też szkielet, więc wymiary są wspólne. */
export function Block({ children }: { children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3.5 border-b border-hairline pt-block-top pb-block-bottom">{children}</section>
  );
}
