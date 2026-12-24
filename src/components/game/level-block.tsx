import { IconAntennaBars5, IconInfoCircle, IconUsers } from "@tabler/icons-react";
import type { gameLevel, squadType } from "@/db/schema";
import { Block } from "./block";

type Level = (typeof gameLevel.enumValues)[number];
type SquadType = (typeof squadType.enumValues)[number];

// Nazwy z decyzji 170. Opisy ma na razie tylko B i BB, bo tylko one są na ekranach hi-fi.
// Kolejność wpisów to kolejność poziomów od najniższego.
const levelInfo: Record<Level, { name: string; description?: string }> = {
  D: { name: "Nowicjusz" },
  DD: { name: "Początkujący" },
  C: { name: "Rekreacyjny" },
  CC: { name: "Rekreacyjny+" },
  B: { name: "Średniozaawansowany", description: "Gra regularnie i dobrze zna podstawy gry." },
  BB: { name: "Średniozaawansowany+", description: "Swobodnie wykonuje wszystkie elementy gry." },
  A: { name: "Zaawansowany" },
  AA: { name: "Wyczynowy" },
};
const levelOrder = Object.keys(levelInfo);

const squadNames: Record<SquadType, string> = { mixed: "mieszany", women: "damski", men: "męski" };

/** Poziom (z opisem pod „i”) i Rodzaj składu. */
export function LevelBlock({ levels, squadType }: { levels: Level[]; squadType: SquadType }) {
  const sorted = levels.toSorted((a, b) => levelOrder.indexOf(a) - levelOrder.indexOf(b));

  return (
    <Block>
      {/* <details> otwiera i zamyka sama przeglądarka, także z klawiatury. Klikalny jest cały wiersz (44 px). */}
      <details>
        <summary className="-my-2.5 flex min-h-touch-min cursor-pointer list-none items-center gap-2.5 [&::-webkit-details-marker]:hidden">
          <IconAntennaBars5 aria-hidden size={18} className="shrink-0 text-text-muted" />
          <span className="type-value">{sorted.join(" / ")}</span>
          <span className="type-secondary text-text-muted">poziom</span>
          <IconInfoCircle aria-hidden size={18} className="shrink-0 text-text-muted" />
          <span className="sr-only">– co to znaczy</span>
        </summary>
        <dl className="mt-3 flex flex-col gap-1.5 rounded-md bg-surface-field px-3.5 py-3 type-helper text-text-secondary shadow-popover">
          {sorted.map((level) => (
            <div key={level}>
              <dt className="inline font-semibold text-text">{level}</dt>
              <dd className="inline"> – {[levelInfo[level].name, levelInfo[level].description].filter(Boolean).join(". ")}</dd>
            </div>
          ))}
        </dl>
      </details>
      <p className="flex min-h-6 items-center gap-2.5">
        <IconUsers aria-hidden size={18} className="shrink-0 text-text-muted" />
        <span className="type-value">{squadNames[squadType]}</span>
        <span className="type-secondary text-text-muted">skład</span>
      </p>
    </Block>
  );
}
