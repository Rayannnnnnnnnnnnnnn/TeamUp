"use client";
// "use client", bo wiersz otwiera arkusz Gracza i ma suwak. Co można zrobić z Wpłatą, liczy serwer (confirmTo, canUndo).

import { IconArrowBackUp, IconCash, IconChevronRight, IconCoins, IconDeviceMobile, IconUser, type Icon } from "@tabler/icons-react";
import { useState } from "react";
import { Avatar } from "@/components/game/avatar";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { SlideToConfirm } from "@/components/ui/slide-to-confirm";
import { StatusChip } from "@/components/ui/status-chip";
import { formatMoney } from "@/lib/format";
import type { PaymentStatus } from "@/lib/payment-view";
import type { PaymentMethod } from "@/lib/signup/rules";
import { paymentRowId, usePaymentActions } from "./payment-feedback";

export type PaymentRowData = {
  /** Id Wpłaty */
  id: string;
  name: string;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  /** Płaci Cenę dla posiadaczy karty */
  hasMultisport: boolean;
  /** „wypisany 14.12”, „usunięty”; null na Liście Gry */
  departure: string | null;
  /** Status po potwierdzeniu; null, gdy nie ma czego potwierdzać */
  confirmTo: "confirmed" | "to_refund" | null;
  canUndo: boolean;
};

type PaymentRowProps = {
  payment: PaymentRowData;
  /** Tekst pod imieniem */
  detail: string;
  /** Kolejna Wpłata tej samej osoby: bez awatara, bo imię stoi wyżej */
  nested?: boolean;
};

/** Wiersz Gracza z Wpłatą. Dotknięcie otwiera arkusz, a gdy Wpłata czeka na potwierdzenie, suwak jest od razu pod spodem. */
export function PaymentRow({ payment, detail, nested = false }: PaymentRowProps) {
  const { isBusy, errorOf, clearError, confirm, undo } = usePaymentActions();
  const [open, setOpen] = useState(false);
  const { id, name, amount, status, confirmTo, canUndo } = payment;
  const busy = isBusy(id);
  const error = errorOf(id);
  const slider = { label: `Potwierdź Wpłatę: ${name}`, busy };

  function changeOpen(next: boolean) {
    setOpen(next);
    // Przeczytany błąd nie wraca przy następnym otwarciu.
    if (!next) clearError(id);
  }

  /** Po błędzie arkusz zostaje otwarty i pokazuje, co się stało. */
  async function runInSheet(change: typeof confirm) {
    if (await change(payment)) setOpen(false);
  }

  function confirmInRow() {
    // Suwak zaraz zniknie, więc fokus przechodzi na wiersz Gracza.
    document.getElementById(paymentRowId(id))?.focus({ preventScroll: true });
    confirm(payment);
  }

  return (
    <>
      <Sheet
        open={open}
        onOpenChange={changeOpen}
        title={name}
        description={amount === 0 ? (payment.hasMultisport ? "Za darmo z kartą Multisport" : "Za darmo") : <StatusChip status={status} />}
        trigger={
          <button
            id={paymentRowId(id)}
            type="button"
            // Safari nie ustawia fokusu na dotkniętym przycisku, a Sheet oddaje fokus temu, kto go miał przed otwarciem.
            onClick={(event) => event.currentTarget.focus({ preventScroll: true })}
            className="flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-sm text-left"
          >
            {nested ? <span className="w-8.5 shrink-0" /> : <Avatar name={name} />}
            {/* Gdy status nie mieści się obok imienia, przechodzi pod spód */}
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 py-1">
              <span className="min-w-0 flex-1 basis-28">
                {!nested && <span className="block type-body wrap-anywhere">{name}</span>}
                {detail && <span className="block type-helper text-text-muted">{detail}</span>}
              </span>
              <RowStatus payment={payment} />
            </span>
            <IconChevronRight aria-hidden size={18} className="-mr-1 shrink-0 text-text-muted" />
          </button>
        }
        footer={
          confirmTo && (
            <div className="min-w-0 flex-1">
              <SlideToConfirm {...slider} size="sheet" onConfirm={() => runInSheet(confirm)} />
            </div>
          )
        }
      >
        <PaymentDetails payment={payment} />
        {canUndo && (
          // aria-disabled zamiast disabled: przycisk nie traci fokusu, gdy zapis się nie uda.
          <Button variant="outline" className="mt-3" aria-disabled={busy} onClick={() => runInSheet(undo)}>
            <IconArrowBackUp aria-hidden size={18} />
            {busy ? "Cofam…" : "Cofnij potwierdzenie"}
          </Button>
        )}
        {error && <p role="alert" className="mt-3 type-secondary text-accent-text">{error}</p>}
      </Sheet>
      {confirmTo && status === "awaiting_confirmation" && (
        <div className="pt-1.5 pb-2 pl-11.5">
          <SlideToConfirm {...slider} onConfirm={confirmInRow} />
        </div>
      )}
    </>
  );
}

function RowStatus({ payment: { amount, status, departure } }: { payment: PaymentRowData }) {
  if (amount === 0) return departure ? null : <span className="shrink-0 type-secondary text-text-secondary">za darmo</span>;
  // Kto odszedł i nie zapłacił, nic już nie jest winien, więc „Do zapłaty” by myliło. Szczegóły są w arkuszu.
  if (departure && status === "to_pay") return null;
  return (
    <span className="flex shrink-0 items-center gap-1.5 type-secondary">
      <StatusChip status={status} />
      {status === "to_refund" && <span className="font-semibold tabular-nums">{formatMoney(amount)}</span>}
    </span>
  );
}

function PaymentDetails({ payment: { amount, status, method, hasMultisport, departure, confirmTo } }: { payment: PaymentRowData }) {
  const hint = paymentHint();
  return (
    <>
      <dl className="mt-2.5 divide-y divide-hairline">
        {departure && <Detail Icon={IconUser} label="Zapis" value={departure} />}
        {amount > 0 && (
          <>
            <Detail Icon={IconCoins} label={hasMultisport ? "kwota z kartą Multisport" : "kwota"} value={formatMoney(amount)} />
            <Detail Icon={method === "cash" ? IconCash : IconDeviceMobile} label="sposób płatności" value={method === "cash" ? "gotówka" : "BLIK"} />
          </>
        )}
      </dl>
      {hint && <p className="mt-1.5 type-helper text-text-muted">{hint}</p>}
    </>
  );

  function paymentHint() {
    if (confirmTo) {
      return (
        "Sprawdź w banku, czy przelew doszedł. Potwierdzenie możesz później cofnąć." +
        (confirmTo === "to_refund" ? " Po potwierdzeniu Wpłata będzie do zwrotu." : "")
      );
    }
    if (status === "to_refund") return "Pieniądze oddajesz poza TeamUp, np. BLIK-iem.";
    if (method === "cash" && amount > 0 && !departure) return "Gotówkę rozliczacie na miejscu, więc nie potwierdzasz jej tutaj.";
    return null;
  }
}

function Detail({ Icon, label, value }: { Icon: Icon; label: string; value: string }) {
  return (
    <div className="flex min-h-11.5 items-center gap-3 type-body-sm">
      <Icon aria-hidden size={18} className="shrink-0 text-text-muted" />
      <dt className="flex-1 text-text-muted">{label}</dt>
      <dd className="text-right font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
