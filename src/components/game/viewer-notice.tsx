import { IconBallVolleyball, IconCircleCheck, IconHourglass, IconUserX, type Icon } from "@tabler/icons-react";
import { Notice } from "@/components/ui/notice";
import { refusalMessages } from "@/lib/signup/messages";
import { Block } from "./block";

export type ViewerState = "on_roster" | "on_waitlist" | "removed" | "organizer" | "expired";

type ViewerNoticeProps = { state: ViewerState; /** Wolne miejsca dla nowych osób */ free: number };

/** Co ta Gra znaczy dla oglądającej osoby. Imiona, kwota i BLIK dojdą z widokiem zapisanego Gracza (SG-06). */
export function ViewerNotice({ state, free }: ViewerNoticeProps) {
  const { Icon, tone, title, text } = content(state, free);
  return (
    // alert: po zapisie albo upływie czasu czytnik ekranu od razu powie, co się stało
    <div role="alert">
      <Block>
        <Notice Icon={Icon} tone={tone} title={title}>{text}</Notice>
      </Block>
    </div>
  );
}

function content(state: ViewerState, free: number): { Icon: Icon; tone?: "problem"; title: string; text: string } {
  switch (state) {
    case "on_roster":
      return { Icon: IconCircleCheck, title: "Jesteś na Liście Gry", text: "Twoje miejsce jest potwierdzone." };
    case "expired":
      return {
        Icon: IconHourglass,
        tone: "problem",
        title: "Czas minął, zwolniliśmy miejsce",
        text:
          "Zapis nie został potwierdzony kodem w ciągu 2 minut. " +
          (free > 0 ? "Wolne miejsca wciąż są – możesz zapisać się jeszcze raz." : "Wolnych miejsc już nie ma."),
      };
    case "on_waitlist":
      return { Icon: IconHourglass, title: "Jesteś na Liście rezerwowej", text: refusalMessages.on_waitlist.text };
    case "removed":
      return { Icon: IconUserX, tone: "problem", ...refusalMessages.removed };
    case "organizer":
      return { Icon: IconBallVolleyball, title: "To Twoja Gra", text: "Organizujesz tę Grę, więc nie zapisujesz się na nią." };
  }
}
