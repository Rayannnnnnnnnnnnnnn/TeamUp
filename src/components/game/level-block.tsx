import { IconAntennaBars5, IconInfoCircle, IconUsers } from "@tabler/icons-react";
import { levelInfo, sortLevels, squadNames, type Level, type SquadType } from "@/lib/levels";
import { Block } from "./block";

/** Poziom (z opisem pod „i”) i Rodzaj składu. */
export function LevelBlock({ levels, squadType }: { levels: Level[]; squadType: SquadType }) {
  const sorted = sortLevels(levels);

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
              <dd className="inline"> – {levelInfo[level].name}. {levelInfo[level].description}</dd>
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
