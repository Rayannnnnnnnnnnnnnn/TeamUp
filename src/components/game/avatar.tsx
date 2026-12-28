/** Kółko 34 px z pierwszą literą imienia. Czytnik ekranu je pomija, bo imię stoi obok. */
export function Avatar({ name, highlighted = false }: { name: string; highlighted?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-8.5 shrink-0 items-center justify-center rounded-full type-body-sm font-semibold ${highlighted ? "bg-banner text-on-banner" : "bg-surface-field text-text-secondary"}`}
    >
      {firstLetter(name)}
    </span>
  );
}

/** Pierwszy cały znak, bo emoji i litery ze znakami złożonymi zajmują w tekście więcej niż jedną pozycję. */
const firstLetter = (name: string) => ([...new Intl.Segmenter("pl").segment(name)][0]?.segment ?? "").toUpperCase();
