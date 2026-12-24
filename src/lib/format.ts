// Zapis kwot, dat i liczebników po polsku. Godziny zawsze w czasie polskim, niezależnie od serwera.
const timeZone = "Europe/Warsaw";

const money = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });
const day = new Intl.DateTimeFormat("pl-PL", { weekday: "long", day: "numeric", month: "long", timeZone });
const time = new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
const plural = new Intl.PluralRules("pl-PL");

/** 1667 groszy: „16,67 zł” (przed „zł” stoi twarda spacja, więc kwota się nie łamie) */
export function formatMoney(grosze: number): string {
  return money.format(grosze / 100);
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

/** „Lista rezerwowa jest pusta”, „1 osoba na Liście rezerwowej”, „2 osoby…”, „5 osób…” */
export function formatWaitlist(count: number): string {
  if (count === 0) return "Lista rezerwowa jest pusta";
  const form = plural.select(count);
  const people = form === "one" ? "osoba" : form === "few" ? "osoby" : "osób";
  return `${count} ${people} na Liście rezerwowej`;
}
