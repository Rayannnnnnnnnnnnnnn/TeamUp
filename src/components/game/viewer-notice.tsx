import { IconBallVolleyball, IconCircleCheck, IconHourglass, IconUserX, type Icon } from "@tabler/icons-react";
import { Notice } from "@/components/ui/notice";
import { refusalMessages, timeUpMessage } from "@/lib/signup/messages";
import { Block } from "./block";

export type ViewerState = "on_roster" | "on_waitlist" | "removed" | "organizer" | "expired";

type ViewerNoticeProps = { state: ViewerState; /** Wolne miejsca dla nowych osób */ free: number };

/** Co ta Gra znaczy dla oglądającej osoby. Imiona, kwota i BLIK dojdą z widokiem zapisanego Gracza (SG-06). */
export function ViewerNotice({ state, free }: ViewerNoticeProps) {
  const { Icon, tone, title, text } = content(state, free);
  return (
    <Block>
      <Notice Icon={Icon} tone={tone} title={title}>{text}</Notice>
    </Block>
  );
}

function content(state: ViewerState, free: number): { Icon: Icon; tone?: "problem"; title: string; text: string } {
  switch (state) {
    case "on_roster":
      return { Icon: IconCircleCheck, title: "Jesteś na Liście Gry", text: "Twoje miejsce jest potwierdzone." };
    case "expired":
      return { Icon: IconHourglass, tone: "problem", ...timeUpMessage(free > 0) };
    case "on_waitlist":
      return { Icon: IconHourglass, title: "Jesteś na Liście rezerwowej", text: refusalMessages.on_waitlist.text };
    case "removed":
      return { Icon: IconUserX, tone: "problem", ...refusalMessages.removed };
    case "organizer":
      return { Icon: IconBallVolleyball, title: "To Twoja Gra", text: "Organizujesz tę Grę, więc nie zapisujesz się na nią." };
  }
}
