import { Avatar } from "@/components/game/avatar";
import { Block } from "@/components/game/block";
import { PaymentRow, type PaymentRowData } from "./payment-row";
import { DEPARTURES_ID } from "./payment-summary";

type DeparturesProps = {
  /** Po jednym wpisie na Gracza (decyzja 168) */
  people: { name: string; isBack: boolean; payments: PaymentRowData[] }[];
};

/** Wypisani i usunięci ze statusem Wpłaty: od niego zależy, komu oddać pieniądze (WO-08-3, WO-19-1). */
export function Departures({ people }: DeparturesProps) {
  const hasRefund = people.some(({ payments }) => payments.some(({ status }) => status === "to_refund"));

  return (
    <div id={DEPARTURES_ID} className="scroll-mt-topbar-h">
      <Block>
        <h2 className="type-section">Wypisani i usunięci</h2>
        {hasRefund && <p className="-mt-1.5 type-helper text-text-muted">Pieniądze oddajesz poza TeamUp, np. BLIK-iem.</p>}
        <ul className="divide-y divide-hairline">
          {people.map(({ name, isBack, payments }) => {
            const back = isBack ? "zapisany ponownie" : null;
            return (
              <li key={payments[0].id} className="py-1.5">
                {payments.length === 1 ? (
                  <PaymentRow payment={payments[0]} detail={[payments[0].departure, back].filter(Boolean).join(", ")} />
                ) : (
                  <>
                    <div className="flex min-h-11 items-center gap-3">
                      <Avatar name={name} />
                      <div className="min-w-0 flex-1">
                        <p className="type-body wrap-anywhere">{name}</p>
                        {back && <p className="type-helper text-text-muted">{back}</p>}
                      </div>
                    </div>
                    {payments.map((payment) => (
                      <PaymentRow key={payment.id} payment={payment} detail={payment.departure ?? ""} nested />
                    ))}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </Block>
    </div>
  );
}
