"use client";
// "use client", bo suwak śledzi palec, mysz i klawiaturę. O tym, co znaczy potwierdzenie, decyduje rodzic (onConfirm).

import { IconArrowRight, IconChevronsRight } from "@tabler/icons-react";
import { useRef, useState, type PointerEvent } from "react";

type SlideToConfirmProps = {
  /** Nazwa dla czytnika ekranu, np. „Potwierdź Wpłatę: Michał” */
  label: string;
  onConfirm: () => void;
  /** Trwa zapis: kółko stoi na końcu, a suwak nie reaguje */
  busy?: boolean;
  /** row: w wierszu listy, sheet: na piłce pod kartą arkusza */
  size?: "row" | "sheet";
};

const sizes = {
  row: { track: "h-12 bg-surface-field inset-ring inset-ring-hairline text-text-secondary", thumb: "size-10", text: "pl-12 type-secondary font-semibold", room: 48 },
  sheet: { track: "h-14 bg-glass-fill shadow-glass-edge backdrop-blur-glass-btn text-on-banner", thumb: "size-12", text: "pl-14 type-button-sm", room: 56 },
};

/** Puszczone wcześniej kółko wraca na początek */
const THRESHOLD = 0.9;
/** Jedno naciśnięcie strzałki to ćwierć drogi, więc jednym klawiszem nic się nie potwierdzi (WO-11-6) */
const KEY_STEP = 25;

/**
 * Suwak „Przesuń, aby potwierdzić”. Palec i mysz przesuwają tylko kółko. Klawiatura i czytnik ekranu używają
 * prawdziwego <input type="range"> pod spodem: VoiceOver i TalkBack umieją go obsłużyć same.
 */
export function SlideToConfirm({ label, onConfirm, busy = false, size = "row" }: SlideToConfirmProps) {
  const { track, thumb, text, room } = sizes[size];
  const trackRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; length: number } | null>(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  const position = (clientX: number) => {
    if (!start.current) return 0;
    return Math.min(1, Math.max(0, (clientX - start.current.x) / start.current.length));
  };

  function finish(value: number) {
    start.current = null;
    setDragging(false);
    setProgress(0);
    if (value >= THRESHOLD) onConfirm();
  }

  function handleDown(event: PointerEvent<HTMLSpanElement>) {
    if (busy || event.button !== 0 || !trackRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, length: trackRef.current.clientWidth - room };
    setDragging(true);
  }

  function handleKeys(value: number) {
    if (busy) return;
    // Klawisz End skoczyłby od razu na koniec, więc w prawo idziemy najwyżej o jeden krok.
    const next = Math.min(value, Math.round(progress * 100) + KEY_STEP);
    if (next >= 100) finish(1);
    else setProgress(next / 100);
  }

  const shown = busy ? 1 : progress;

  return (
    // touch-pan-y: ruch w pionie przewija stronę (przeglądarka wyśle pointercancel), a ruch w bok obok kółka nic nie robi.
    // Bez tego Chrome na telefonie uznałby go za gest „wstecz” i wyszedł ze strony.
    <div
      ref={trackRef}
      className={`relative flex touch-pan-y items-center justify-center rounded-pill select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${track}`}
    >
      <input
        type="range"
        min={0}
        max={100}
        step={KEY_STEP}
        value={Math.round(shown * 100)}
        // Nie disabled: suwak straciłby fokus, a po nieudanym zapisie trzeba móc spróbować jeszcze raz.
        aria-disabled={busy}
        onChange={(event) => handleKeys(Number(event.target.value))}
        onBlur={() => !dragging && setProgress(0)}
        aria-label={label}
        aria-valuetext={busy ? "Potwierdzam" : `${Math.round(shown * 100)}%. Przesuń do końca, aby potwierdzić`}
        // Dotyk i mysz trafiają w kółko, a nie tutaj: dotknięcie toru nic nie robi.
        className="pointer-events-none absolute inset-0 size-full opacity-0"
      />
      <span aria-hidden className={`${text} pr-3.5`}>{busy ? "Potwierdzam…" : "Przesuń, aby potwierdzić"}</span>
      {!busy && <IconChevronsRight aria-hidden size={18} className="absolute right-4 opacity-50 max-[359px]:hidden" />}
      <span
        aria-hidden
        onPointerDown={handleDown}
        onPointerMove={(event) => start.current && setProgress(position(event.clientX))}
        onPointerUp={(event) => start.current && finish(position(event.clientX))}
        onPointerCancel={() => finish(0)}
        style={{ left: `calc(4px + ${shown} * (100% - ${room}px))` }}
        className={`absolute top-1 flex touch-pan-y items-center justify-center rounded-full bg-selected text-on-banner shadow-glass-edge ${thumb} ${busy ? "" : dragging ? "cursor-grabbing" : "cursor-grab"} ${dragging ? "" : "transition-[left] duration-200"}`}
      >
        <IconArrowRight size={size === "row" ? 18 : 22} />
      </span>
    </div>
  );
}
