import type { Refusal } from "./rules";

/** Co powiedzieć osobie, której serwer nie zapisał. O „expired” mówi timeUpMessage. */
export const refusalMessages: Record<Exclude<Refusal, "expired">, { title: string; text: string }> = {
  full: { title: "Ktoś był szybszy", text: "Wolnych miejsc już nie ma, więc nie zapisaliśmy Cię na tę Grę." },
  on_roster: { title: "Jesteś już na Liście Gry", text: "Drugi raz nie trzeba się zapisywać. Twoje miejsce czeka." },
  on_waitlist: { title: "Jesteś już na Liście rezerwowej", text: "Gdy zwolni się miejsce, wskoczysz na Listę Gry automatycznie." },
  removed: { title: "Organizator usunął Cię z tej Gry", text: "Na tę Grę nie możesz zapisać się ponownie." },
  cancelled: { title: "Gra została odwołana", text: "Nie można już zapisać się na tę Grę." },
  started: { title: "Zapisy są już zamknięte", text: "Ta Gra już się rozpoczęła." },
  organizer: { title: "To Twoja Gra", text: "Organizujesz tę Grę, więc nie zapisujesz się na nią." },
  cash_not_allowed: { title: "Ta Gra jest bez gotówki", text: "Organizator przyjmuje tylko BLIK. Zapisz się jeszcze raz z tym sposobem płatności." },
  not_found: { title: "Nie ma takiej Gry", text: "Sprawdź, czy link jest pełny." },
};

/** SG-05: ta sama treść w oknie i na stronie */
export function timeUpMessage(hasFreeSpots: boolean) {
  return {
    title: "Czas minął, zwolniliśmy miejsce",
    text:
      "Zapis nie został potwierdzony kodem w ciągu 2\u00a0minut. " +
      (hasFreeSpots ? "Wolne miejsca wciąż są – możesz zapisać się jeszcze raz." : "Wolnych miejsc już nie ma."),
  };
}
