// Bez "use client": pasek to same linki.
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";

/** Szklany pasek u góry. Ujemny margines sprawia, że baner wchodzi pod niego. */
export function TopBar({ backHref }: { backHref: string }) {
  return (
    <header className="sticky top-0 z-20 -mb-topbar-h flex h-topbar-h shrink-0 items-center gap-0.5 bg-glass-bar px-1.5 backdrop-blur-bar backdrop-saturate-140">
      <Link href={backHref} aria-label="Wstecz" className="flex size-touch-min items-center justify-center rounded-md">
        <IconArrowLeft aria-hidden size={22} />
      </Link>
      <span className="type-logo">teamup</span>
    </header>
  );
}
