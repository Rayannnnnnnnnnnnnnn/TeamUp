// Bez "use client": tylko wyświetla status.
import {
  IconArrowBackUp,
  IconCircleCheck,
  IconCoins,
  IconHourglass,
  IconInfoCircle,
  type Icon,
} from "@tabler/icons-react";
// Sam typ: `import type` znika przy budowaniu, więc kod bazy nie trafi do przeglądarki.
import type { paymentStatus } from "@/db/schema";

export type PaymentStatus = (typeof paymentStatus.enumValues)[number];

// Record wymusza komplet: nowy status w bazie bez wpisu tutaj zatrzyma typecheck.
const statuses: Record<PaymentStatus, { label: string; Icon: Icon; iconColor: string }> = {
  to_pay: { label: "Do zapłaty", Icon: IconCoins, iconColor: "text-text-muted" },
  awaiting_confirmation: { label: "Czeka na potwierdzenie", Icon: IconHourglass, iconColor: "text-text-muted" },
  confirmed: { label: "Potwierdzona", Icon: IconCircleCheck, iconColor: "text-teal" },
  not_confirmed: { label: "Niepotwierdzona", Icon: IconInfoCircle, iconColor: "text-accent" },
  to_refund: { label: "Do zwrotu", Icon: IconArrowBackUp, iconColor: "text-text-muted" },
};

/** Status Wpłaty. Kolor niesie tylko ikona, a znaczenie zawsze jest też w tekście. */
export function StatusChip({ status }: { status: PaymentStatus }) {
  const { label, Icon, iconColor } = statuses[status];
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 type-secondary text-text-secondary">
      <Icon aria-hidden size={16} className={`shrink-0 ${iconColor}`} />
      {label}
    </span>
  );
}
