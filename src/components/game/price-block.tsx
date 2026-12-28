import { IconArrowBackUp, IconCoins, IconCreditCard, type Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { formatMoney } from "@/lib/format";
import { calculatePrice } from "@/lib/price";
import { Block } from "./block";

type PriceBlockProps = {
  venueCost: number;
  maxPlayers: number;
  multisportPrice: number | null;
  cashAllowed: boolean;
  refundHours: number;
};

/** Cena, a pod nią w ramce: karta Multisport, sposoby płatności i Okres zwrotu. */
export function PriceBlock({ venueCost, maxPlayers, multisportPrice, cashAllowed, refundHours }: PriceBlockProps) {
  return (
    <Block>
      <p className="flex items-baseline gap-1.5">
        <span className="type-price">{formatMoney(calculatePrice({ venueCost, maxPlayers }))}</span>
        <span className="type-secondary text-text-muted">za osobę</span>
      </p>
      <ul className="mt-0.5 divide-y divide-hairline rounded-lg bg-surface-field px-4 py-0.5">
        {multisportPrice !== null && (
          <Row Icon={IconCreditCard}>
            Z kartą Multisport
            <span className="ml-auto pl-3 font-semibold text-text tabular-nums">{formatMoney(multisportPrice)}</span>
          </Row>
        )}
        <Row Icon={IconCoins}>{cashAllowed ? "BLIK albo gotówka" : "BLIK"}</Row>
        <Row Icon={IconArrowBackUp}>
          {refundHours === 0 ? (
            "Zwrot do rozpoczęcia Gry"
          ) : (
            <span>
              Zwrot do <span className="font-semibold tabular-nums">{refundHours} h</span> przed Grą
            </span>
          )}
        </Row>
      </ul>
    </Block>
  );
}

function Row({ Icon, children }: { Icon: Icon; children: ReactNode }) {
  return (
    <li className="flex min-h-touch-min items-center gap-3 type-body-sm leading-5 text-text-secondary">
      <Icon aria-hidden size={18} className="shrink-0 text-text-muted" />
      {children}
    </li>
  );
}
