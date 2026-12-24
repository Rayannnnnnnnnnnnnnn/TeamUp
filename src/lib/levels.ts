import type { gameLevel, squadType } from "@/db/schema";

export type Level = (typeof gameLevel.enumValues)[number];
export type SquadType = (typeof squadType.enumValues)[number];

// Nazwy z decyzji 170, opisy z decyzji 174. Kolejność wpisów to kolejność poziomów od najniższego.
export const levelInfo: Record<Level, { name: string; description: string }> = {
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

/** Poziomy od najniższego, bo w bazie leżą w kolejności zaznaczenia. */
export function sortLevels(levels: Level[]): Level[] {
  return levels.toSorted((a, b) => levelOrder.indexOf(a) - levelOrder.indexOf(b));
}

/** Rodzaj składu */
export const squadNames: Record<SquadType, string> = { mixed: "mieszany", women: "damski", men: "męski" };
