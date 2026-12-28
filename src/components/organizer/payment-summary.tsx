import { IconCash, IconChevronRight, IconArrowBackUp, IconCircleCheck, IconCoins, IconCreditCard, IconHourglass, IconInfoCircle, type Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Block } from "@/components/game/block";
import { formatMoney, formatPrice } from "@/lib/format";
import type { PaymentSummary as Summary, Refund } from "@/lib/organizer-panel";

type PaymentSummaryProps = Summary & {
  refunds: Refund[];
  /** Stała Cena i Cena dla posiadaczy karty, w groszach (decyzja 179) */
  price: number;
  multisportPrice: number | null;
};

/** Blok „wpłaty BLIK-iem”: ile już potwierdzono, komu oddać pieniądze i liczniki (HU-08). Zera ukrywamy. */
export function PaymentSummary({ confirmedAmount, totalAmount, counts, refunds, price, multisportPrice }: PaymentSummaryProps) {
  const rows: { label: string; count: number; Icon: Icon; color?: string }[] = [
    { label: "Potwierdzone", count: counts.confirmed, Icon: IconCircleCheck, color: "text-teal" },
    { label: "Czekają na potwierdzenie", count: counts.awaiting, Icon: IconHourglass },
    { label: "Niepotwierdzone", count: counts.notConfirmed, Icon: IconInfoCircle, color: "text-accent" },
    { label: "Do zapłaty BLIK-iem", count: counts.toPay, Icon: IconCoins },
    { label: "Gotówka na miejscu", count: counts.cash, Icon: IconCash },
  ];

  return (
    <Block>
      <h2 className="type-label text-text-muted">wpłaty BLIK-iem</h2>
      {totalAmount > 0 ? (
        <div className="-mt-1 flex flex-col gap-3">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="type-price">{formatMoney(confirmedAmount)}</span>
            <span className="type-body-sm text-text-secondary">z {formatMoney(totalAmount)} potwierdzone</span>
          </p>
          <div aria-hidden className="h-1.5 overflow-hidden rounded-pill bg-surface-field">
            <div className="h-full rounded-pill bg-teal" style={{ width: `${(100 * confirmedAmount) / totalAmount}%` }} />
          </div>
        </div>
      ) : (
        <p className="-mt-1 type-body-sm text-text-secondary">Nikt z Listy Gry nie płaci BLIK-iem.</p>
      )}
      {refunds.length > 0 && <RefundCard refunds={refunds} />}
      <ul className="divide-y divide-hairline rounded-lg bg-surface-card px-4 py-0.5 shadow-card">
        {rows.filter(({ count }) => count > 0).map(({ label, count, Icon, color }) => (
          <Row key={label} Icon={Icon} color={color} value={count}>{label}</Row>
        ))}
        <Row Icon={IconCreditCard} value={formatPrice(price)}>
          Cena za osobę
          {multisportPrice !== null && price > 0 && (
            <span className="block type-label font-normal">z kartą Multisport {formatPrice(multisportPrice)}</span>
          )}
        </Row>
      </ul>
    </Block>
  );
}

function Row({ Icon, color = "text-text-muted", value, children }: { Icon: Icon; color?: string; value: ReactNode; children: ReactNode }) {
  return (
    <li className="flex min-h-touch-min items-center gap-3 py-1.5">
      <Icon aria-hidden size={18} className={`shrink-0 ${color}`} />
      <span className="flex-1 type-body-sm leading-5 text-text-secondary">{children}</span>
      <span className="type-value tabular-nums">{value}</span>
    </li>
  );
}

/** Skrót do listy „Wypisani i usunięci” na dole strony */
function RefundCard({ refunds }: { refunds: Refund[] }) {
  const total = refunds.reduce((sum, { amount }) => sum + amount, 0);
  const [first] = refunds;
  return (
    <a href={`#${DEPARTURES_ID}`} className="flex items-center gap-3 rounded-lg bg-accent/12 px-3.5 py-3 inset-ring inset-ring-accent/28">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/18 text-accent">
        <IconArrowBackUp aria-hidden size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block type-value">Oddaj {formatMoney(total)}</span>
        <span className="block type-helper wrap-anywhere text-text-secondary">
          {refunds.length === 1 ? [first.name, first.note].filter(Boolean).join(" · ") : refunds.map(({ name }) => name).join(", ")}
        </span>
      </span>
      <IconChevronRight aria-hidden size={18} className="shrink-0 text-text-muted" />
    </a>
  );
}

/** Kotwica, do której prowadzi karta „Oddaj …” */
export const DEPARTURES_ID = "wypisani";
