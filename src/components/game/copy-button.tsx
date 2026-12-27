"use client";
// "use client", bo do schowka pisze przeglądarka. Dostaje tylko numer, który i tak widać obok.

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useState } from "react";

const messages = {
  copied: "Skopiowano numer.",
  // Schowek bywa zablokowany w przeglądarce Messengera, a na adresach bez https nie ma go wcale.
  failed: "Nie udało się skopiować. Przytrzymaj numer, żeby go zaznaczyć.",
};

export function CopyButton({ value }: { value: string }) {
  const [result, setResult] = useState<keyof typeof messages | null>(null);

  useEffect(() => {
    if (result !== "copied") return;
    const timeout = setTimeout(() => setResult(null), 2500);
    return () => clearTimeout(timeout);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      {/* Pigułka ma 40 px, a niewidoczne ::after powiększa cel dotyku do 48 px */}
      <button
        type="button"
        onClick={copy}
        aria-label="Kopiuj numer do BLIK-a"
        className="relative inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-pill bg-bg px-3 type-secondary font-semibold after:absolute after:inset-x-0 after:-inset-y-1"
      >
        {result === "copied" ? <IconCheck aria-hidden size={16} className="text-teal" /> : <IconCopy aria-hidden size={16} />}
        {result === "copied" ? "Skopiowano" : "Kopiuj"}
      </button>
      {/* Błąd zajmuje cały wiersz pod numerem, a udane kopiowanie widać na przycisku */}
      <p role="status" className={result === "failed" ? "w-full type-helper text-accent-text" : "sr-only"}>
        {result && messages[result]}
      </p>
    </>
  );
}
