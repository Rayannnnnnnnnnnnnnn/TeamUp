import {
  IconBallVolleyball,
  IconCheck,
  IconClock,
  IconCoins,
  IconHourglass,
  IconSearch,
  IconUsers,
  IconUserX,
  IconX,
} from "@tabler/icons-react";
import type { SheetIcon } from "@/components/ui/sheet-surface";
import type { Refusal } from "./rules";

type Message = { title: string; text: string; /** Ikona okna; komunikat na stronie ma własną */ icon: SheetIcon };

/** Co powiedzieć osobie, której serwer nie zapisał. O „expired” mówi timeUpMessage. */
export const refusalMessages: Record<Exclude<Refusal, "expired">, Message> = {
  full: {
    title: "Ktoś był szybszy",
    text: "Ostatnie miejsce jest już zajęte.",
    icon: { Icon: IconUsers, tone: "problem" },
  },
  on_roster: {
    title: "Masz już miejsce",
    text: "Jesteś na Liście Gry, nie musisz zapisywać się drugi raz.",
    icon: { Icon: IconCheck, tone: "done" },
  },
  on_waitlist: {
    title: "Jesteś już na Liście rezerwowej",
    text: "Gdy zwolni się miejsce, wskoczysz na Listę Gry automatycznie.",
    icon: { Icon: IconHourglass, tone: "neutral" },
  },
  removed: {
    title: "Organizator usunął Cię z tej Gry",
    text: "Na tę Grę nie możesz zapisać się ponownie.",
    icon: { Icon: IconUserX, tone: "problem" },
  },
  cancelled: {
    title: "Gra odwołana",
    text: "Zapisy są zamknięte.",
    icon: { Icon: IconX, tone: "problem" },
  },
  started: {
    title: "Ta Gra już się rozpoczęła",
    text: "Zapisy są zamknięte.",
    icon: { Icon: IconClock, tone: "neutral" },
  },
  organizer: {
    title: "To Twoja Gra",
    text: "Organizator nie musi się zapisywać.",
    icon: { Icon: IconBallVolleyball, tone: "neutral" },
  },
  cash_not_allowed: {
    title: "Tu zapłacisz tylko BLIK-iem",
    text: "Zapisz się jeszcze raz i wybierz BLIK.",
    icon: { Icon: IconCoins, tone: "neutral" },
  },
  not_found: {
    title: "Nie ma takiej Gry",
    text: "Sprawdź, czy link jest pełny.",
    icon: { Icon: IconSearch, tone: "neutral" },
  },
};

/** SG-05: ta sama treść w oknie i na stronie */
export function timeUpMessage(hasFreeSpots: boolean): Message {
  return {
    title: "Czas minął, zwolniliśmy miejsce",
    text:
      "Zapis nie został potwierdzony kodem w ciągu 2\u00a0minut. " +
      (hasFreeSpots ? "Wolne miejsca wciąż są – możesz zapisać się jeszcze raz." : "Wolnych miejsc już nie ma."),
    icon: { Icon: IconHourglass, tone: "problem" },
  };
}
