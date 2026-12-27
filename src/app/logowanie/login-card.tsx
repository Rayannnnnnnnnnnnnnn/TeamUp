// Bez "use client": sam wygląd. Każdy krok logowania wstawia tu swoją treść.
import { IconX } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SheetCard, sheetCloseClasses } from "@/components/ui/sheet-surface";

type LoginCardProps = {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** Dokąd prowadzi X: tam, skąd osoba przyszła */
  returnTo: string;
};

/** Karta kroku logowania. Stała wysokość sprawia, że między krokami zmienia się tylko treść. */
export function LoginCard({ title, returnTo, ...card }: LoginCardProps) {
  return (
    <SheetCard
      className="min-h-87 shrink-0"
      title={<h1>{title}</h1>}
      close={
        <Link href={returnTo} aria-label="Zamknij" className={sheetCloseClasses}>
          <IconX aria-hidden size={20} />
        </Link>
      }
      {...card}
    />
  );
}
