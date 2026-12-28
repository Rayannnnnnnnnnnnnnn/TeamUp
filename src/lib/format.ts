// Zapis kwot, dat i liczebników po polsku. Godziny zawsze w czasie polskim, niezależnie od serwera.
const timeZone = "Europe/Warsaw";

const money = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });
const day = new Intl.DateTimeFormat("pl-PL", { weekday: "long", day: "numeric", month: "long", timeZone });
const weekday = new Intl.DateTimeFormat("pl-PL", { weekday: "long", timeZone });
const shortDate = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "2-digit", timeZone });
const time = new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
const plural = new Intl.PluralRules("pl-PL");

/** 1667 groszy: „16,67 zł” (przed „zł” stoi twarda spacja, więc kwota się nie łamie) */
export function formatMoney(grosze: number): string {
  return money.format(grosze / 100);
}

/** Cena albo kwota Wpłaty: „33,34 zł”, a 0 zł to „za darmo” */
export function formatPrice(grosze: number): string {
  return grosze === 0 ? "za darmo" : formatMoney(grosze);
}

/** „czwartek” */
export function formatWeekday(date: Date): string {
  return weekday.format(date);
}

/** „14.12” */
export function formatShortDate(date: Date): string {
  return shortDate.format(date);
}

/** „czwartek, 31 grudnia” */
export function formatDay(date: Date): string {
  return day.format(date);
}

/** „19:30” */
export function formatTime(date: Date): string {
  return time.format(date);
}

/** „1 wolne miejsce”, „2 wolne miejsca”, „5 wolnych miejsc” */
export function formatFreeSpots(count: number): string {
  if (count === 0) return "Brak wolnych miejsc";
  const form = plural.select(count);
  if (form === "one") return `${count} wolne miejsce`;
  if (form === "few") return `${count} wolne miejsca`;
  return `${count} wolnych miejsc`;
}

/** „1 osoba”, „2 osoby”, „5 osób” */
export function formatPeople(count: number): string {
  const form = plural.select(count);
  return `${count} ${form === "one" ? "osoba" : form === "few" ? "osoby" : "osób"}`;
}

/** „dla 1 osoby”, „dla 5 osób” */
export function formatForPeople(count: number): string {
  return `dla ${count} ${plural.select(count) === "one" ? "osoby" : "osób"}`;
}

/** „Lista rezerwowa jest pusta”, „1 osoba na Liście rezerwowej”, „2 osoby…”, „5 osób…” */
export function formatWaitlist(count: number): string {
  return count === 0 ? "Lista rezerwowa jest pusta" : `${formatPeople(count)} na Liście rezerwowej`;
}

/** „1 osoba w trakcie zapisu” (WO-15-2) */
export function formatInProgress(count: number): string {
  return `${formatPeople(count)} w trakcie zapisu`;
}

/** 107 sekund: „1:47” */
export function formatCountdown(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
