"use client";
// "use client", bo suwak woła funkcję, a funkcji nie da się przekazać z komponentu serwera.

import { useState } from "react";
import { SlideToConfirm } from "@/components/ui/slide-to-confirm";

export function SlideExamples() {
  const [count, setCount] = useState(0);
  const onConfirm = () => setCount((current) => current + 1);
  return (
    <>
      <SlideToConfirm label="Potwierdź Wpłatę: Michał" onConfirm={onConfirm} />
      <div className="rounded-lg bg-banner p-4">
        <SlideToConfirm label="Potwierdź Wpłatę: Ola" onConfirm={onConfirm} size="sheet" />
      </div>
      <SlideToConfirm label="Potwierdź Wpłatę: Zuza" onConfirm={onConfirm} busy />
      <p role="status" className="type-secondary text-text-secondary">Potwierdzono: {count}</p>
    </>
  );
}
