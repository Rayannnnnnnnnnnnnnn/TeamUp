"use client";
// "use client", bo tylko przeglądarka wie, czy treść się mieści i jak daleko ją przewinięto.

import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollFadeProps = { children: ReactNode; className?: string; contentClassName?: string };

/** Przewijana treść, której dół łagodnie zanika, dopóki niżej jest coś jeszcze. */
export function ScrollFade({ children, className = "", contentClassName }: ScrollFadeProps) {
  const area = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const element = area.current;
    if (!element || !content.current) return;
    const check = () => setHasMore(element.scrollHeight - element.scrollTop - element.clientHeight > 1);
    // Obszar zmniejsza np. klawiatura, a treść rośnie np. przez błąd pod polem.
    const observer = new ResizeObserver(check);
    observer.observe(element);
    observer.observe(content.current);
    element.addEventListener("scroll", check, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <div
      ref={area}
      // scroll-pb: pole z fokusem i jego błąd zatrzymują się nad zanikającym dołem
      className={`scroll-pb-10 overflow-y-auto ${hasMore ? "mask-b-from-[calc(100%-2.5rem)]" : ""} ${className}`}
    >
      <div ref={content} className={contentClassName}>{children}</div>
    </div>
  );
}
