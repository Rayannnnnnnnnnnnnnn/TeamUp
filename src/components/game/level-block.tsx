import { IconAntennaBars5, IconInfoCircle, IconUsers } from "@tabler/icons-react";
import type { gameLevel, squadType } from "@/db/schema";
import { Block } from "./block";

type Level = (typeof gameLevel.enumValues)[number];
type SquadType = (typeof squadType.enumValues)[number];

// Nazwy z decyzji 170, opisy z decyzji 174. Kolejność wpisów to kolejność poziomów od najniższego.
const levelInfo: Record<Level, { name: string; description: string }> = {
  D: { name: "Nowicjusz", description: "Dopiero zaczyna, nie ma doświadczenia w siatkówce." },
  DD: { name: "Początkujący", description: "Ma za sobą kilka gier i wciąż uczy się podstaw." },
  C: { name: "Rekreacyjny", description: "Gra rekreacyjnie, błędy zdarzają się często." },
  CC: { name: "Rekreacyjny+", description: "Gra rekreacyjnie, zna podstawy i chce się rozwijać." },
  B: { name: "Średniozaawansowany", description: "Dobrze kontroluje piłkę i atakuje, błędy zdarzają się rzadziej." },
  BB: { name: "Średniozaawansowany+", description: "Ma doświadczenie z drużyny, szybki i mocny atak, dobrze porusza się po boisku." },
  A: { name: "Zaawansowany", description: "Atakuje mocno, gra blokiem, zagrywa z wyskoku lub flotem. Poziom 3–6 ligi TKKF." },
  AA: { name: "Wyczynowy", description: "Gra kombinacyjnie, na wysokim poziomie na swojej pozycji. Poziom 3 ligi lub 1–2 ligi TKKF." },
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
