import { StatusChip } from "@/components/ui/status-chip";
import { formatMoney } from "@/lib/format";
import { cleanBlikNumber, formatBlikNumber, type PaymentStatus, type PaymentView } from "@/lib/payment-view";
import { Block } from "./block";
import { CopyButton } from "./copy-button";
import { PaymentSteps } from "./payment-steps";

type PaymentBlockProps = PaymentView & {
  status: PaymentStatus;
  blikNumber: string | null;
  /** Odbiorca BLIK-a */
  organizerName: string;
};

/** Blok „twoja wpłata” zapisanego Gracza (SG-06 – SG-10, SG-14). Co w nim jest, wybiera paymentView. */
export function PaymentBlock({ status, title, steps, text, amounts, blik, blikNumber, note, organizerName }: PaymentBlockProps) {
  return (
    <Block>
      <div className="flex items-center justify-between gap-3">
        <p className="type-label text-text-muted">twoja wpłata</p>
        <StatusChip status={status} />
      </div>
      {title && <h2 className="type-state tabular-nums">{title}</h2>}
      {text && <p className="type-body-sm wrap-anywhere text-text-secondary">{text}</p>}
      {steps && <PaymentSteps steps={steps} />}
      {amounts && (
        <div className="rounded-lg bg-surface-field p-4">
          <Details items={amounts.map(({ label, amount }) => ({ label, value: formatMoney(amount) }))} />
        </div>
      )}
      {blik && blikNumber && (
        <div className="rounded-lg bg-surface-field p-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="min-w-0 flex-1">
              <p className="type-label text-text-muted">numer do BLIK-a</p>
              <p className="type-section wrap-anywhere tabular-nums">{formatBlikNumber(blikNumber)}</p>
            </div>
            <CopyButton value={cleanBlikNumber(blikNumber)} />
          </div>
          <div aria-hidden className="my-3.5 h-px bg-hairline" />
          <Details
            items={[
              { label: blik.label, value: formatMoney(blik.amount) },
              { label: "odbiorca", value: organizerName },
            ]}
          />
        </div>
      )}
      {note && <p className="type-helper text-text-muted">{note}</p>}
    </Block>
  );
}

function Details({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {items.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="type-label text-text-muted">{label}</dt>
          <dd className="type-value wrap-anywhere tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
