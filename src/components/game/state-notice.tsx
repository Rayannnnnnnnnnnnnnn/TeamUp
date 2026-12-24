import { IconCircleCheck, IconClock, IconX } from "@tabler/icons-react";
import { Notice } from "@/components/ui/notice";
import type { GameState } from "@/lib/game-state";
import { Block } from "./block";

type StateNoticeProps = { state: Exclude<GameState, "planned">; cancelReason: string | null };

/** Dlaczego na tę Grę nie można się już zapisać (SG-14, SG-15). */
export function StateNotice({ state, cancelReason }: StateNoticeProps) {
  return (
    <Block>
      {state === "cancelled" && (
        // Powód wpisuje Organizator; React wstawia go jako zwykły tekst
        <Notice Icon={IconX} tone="problem" title="Gra odwołana">
          {cancelReason ? `Powód: „${cancelReason}”` : "Zapisy są zamknięte."}
        </Notice>
      )}
      {state === "started" && (
        <Notice Icon={IconClock} title="Ta Gra już się rozpoczęła">Zapisy są zamknięte.</Notice>
      )}
      {state === "finished" && (
        <Notice Icon={IconCircleCheck} title="Ta Gra jest zakończona">
          Zapisy są zamknięte. Kolejne Gry tego Organizatora znajdziesz w linkach, które udostępnia.
        </Notice>
      )}
    </Block>
  );
}
