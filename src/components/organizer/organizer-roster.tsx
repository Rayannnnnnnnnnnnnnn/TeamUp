import { IconHourglass } from "@tabler/icons-react";
import { Avatar } from "@/components/game/avatar";
import { Block } from "@/components/game/block";
import { SpotCounter } from "@/components/game/spot-counter";
import { formatFreeSpots, formatInProgress } from "@/lib/format";
import type { Spots } from "@/lib/spots";
import { PaymentRow, type PaymentRowData } from "./payment-row";

type OrganizerRosterProps = Pick<Spots, "taken" | "free" | "inProgress"> & {
  /** Imię Organizatora, który gra: jest pierwszy i nie ma Wpłaty (decyzja 152). null, gdy nie gra. */
  organizerName: string | null;
  rows: { payment: PaymentRowData; detail: string }[];
  maxPlayers: number;
  /** Po rozpoczęciu Gry nikt już nie dołączy */
  isOpen: boolean;
};

/** Lista Gry w panelu Organizatora: imię, sposób płatności, karta Multisport i status Wpłaty (WO-08-1, WO-08-2). */
export function OrganizerRoster({ organizerName, rows, taken, free, inProgress, maxPlayers, isOpen }: OrganizerRosterProps) {
  return (
    <Block>
      <SpotCounter taken={taken} maxPlayers={maxPlayers} />
      <p className="sr-only">Zajęte miejsca: {taken} z {maxPlayers}</p>
      {(organizerName !== null || rows.length > 0) && (
        <ul className="divide-y divide-hairline">
          {organizerName !== null && (
            <li className="flex min-h-13 items-center gap-3 py-1.5">
              <Avatar name={organizerName} highlighted />
              <div className="min-w-0 flex-1">
                <p className="type-value wrap-anywhere">{organizerName}</p>
                <p className="type-helper text-text-muted">organizator</p>
              </div>
            </li>
          )}
          {rows.map((row) => (
            <li key={row.payment.id} className="py-1.5">
              <PaymentRow {...row} />
            </li>
          ))}
        </ul>
      )}
      {isOpen && inProgress > 0 && (
        <div className="flex items-center gap-3">
          <span aria-hidden className="flex size-8.5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-accent text-accent">
            <IconHourglass size={16} />
          </span>
          <div className="min-w-0">
            <p className="type-body">{formatInProgress(inProgress)}</p>
            <p className="type-helper text-text-muted">potwierdza e-mail, trzymamy miejsce 2 minuty</p>
          </div>
        </div>
      )}
      {isOpen && <p className="type-value">{free === 0 ? "Komplet" : formatFreeSpots(free)}</p>}
    </Block>
  );
}
