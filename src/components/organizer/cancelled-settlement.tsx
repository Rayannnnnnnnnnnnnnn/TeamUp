import { Avatar } from "@/components/game/avatar";
import { Block } from "@/components/game/block";
import { formatForPeople, formatMoney } from "@/lib/format";
import type { Settlement } from "@/lib/organizer-panel";

/** Rozliczenie odwołanej Gry, tylko do odczytu (WO-08-4): komu oddać pieniądze, a komu nie i dlaczego. */
export function CancelledSettlement({ refunds, noRefund }: Settlement) {
  const total = refunds.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <>
      <Block>
        <h2 className="type-label text-text-muted">do oddania</h2>
        {refunds.length === 0 ? (
          <p className="-mt-1 type-value">Nie masz komu oddawać pieniędzy</p>
        ) : (
          <>
            <p className="-mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="type-price">{formatMoney(total)}</span>
              <span className="type-body-sm text-text-secondary">{formatForPeople(refunds.length)}</span>
            </p>
            <p className="-mt-1 type-helper text-text-muted">Pieniądze oddajesz poza TeamUp, np. BLIK-iem.</p>
            <ul className="divide-y divide-hairline">
              {refunds.map(({ name, amount, note }, i) => (
                <Person key={i} name={name} detail={note} amount={amount} />
              ))}
            </ul>
          </>
        )}
      </Block>
      {noRefund.length > 0 && (
        <Block>
          <h2 className="type-section">Bez zwrotu</h2>
          <ul className="divide-y divide-hairline">
            {noRefund.map(({ name, reason }, i) => (
              <Person key={i} name={name} detail={reason} />
            ))}
          </ul>
        </Block>
      )}
    </>
  );
}

function Person({ name, detail, amount }: { name: string; detail: string | null; amount?: number }) {
  return (
    <li className="flex min-h-13 items-center gap-3 py-1.5">
      <Avatar name={name} />
      <div className="min-w-0 flex-1">
        <p className="type-body wrap-anywhere">{name}</p>
        {detail && <p className="type-helper text-text-muted">{detail}</p>}
      </div>
      {amount !== undefined && <span className="shrink-0 type-value tabular-nums">{formatMoney(amount)}</span>}
    </li>
  );
}
