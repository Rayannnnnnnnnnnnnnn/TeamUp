"use client";
// SG-04: krok z kodem w arkuszu. Samo wpisywanie kodu jest wspólne z logowaniem (code-step.tsx).

import { IconHourglass } from "@tabler/icons-react";
import { useEffect, useState, type RefObject } from "react";
import { CodeStepFields, useCodeStep, useSecondsUntil } from "@/components/auth/code-step";
import { Button } from "@/components/ui/button";
import { SheetStep } from "@/components/ui/sheet";
import { formatCountdown } from "@/lib/format";
import { HOLD_SECONDS } from "@/lib/signup/rules";

type SignupCodeProps = {
  email: string;
  /** Chwila według zegara telefonu, w której minie trzymanie miejsca */
  end: number;
  /** Mówi rodzicowi, że kod właśnie się sprawdza, więc koniec czasu ma poczekać na odpowiedź */
  busyRef: RefObject<boolean>;
  releasing: boolean;
  onChangeEmail: () => void;
  onVerified: () => Promise<{ error: string } | undefined>;
};

const FORM_ID = "kod";

export function SignupCode({ email, end, busyRef, releasing, onChangeEmail, onVerified }: SignupCodeProps) {
  // Pierwszy kod wyszedł, gdy zaczęło się trzymanie miejsca.
  const [sentAt, setSentAt] = useState(end - HOLD_SECONDS * 1000);
  const step = useCodeStep({ email, onVerified, onSent: () => setSentAt(Date.now()) });

  useEffect(() => {
    busyRef.current = step.verifying;
    return () => {
      busyRef.current = false;
    };
  }, [busyRef, step.verifying]);

  return (
    <SheetStep
      title="Wpisz kod z e-maila"
      description={
        <>
          Wysłaliśmy 6-cyfrowy kod na <span className="font-semibold text-text">{email}</span>. Jesteś już na liście –
          potwierdź to kodem.
        </>
      }
      footer={
        <Button type="submit" form={FORM_ID} disabled={step.verifying || step.resending || releasing}>
          {step.verifying ? "Potwierdzam…" : "Potwierdź zapis"}
        </Button>
      }
    >
      <form id={FORM_ID} action={step.submit} noValidate>
        <Countdown end={end} />
        <CodeStepFields
          step={step}
          sentAt={sentAt}
          onChangeEmail={onChangeEmail}
          hint="Bez kodu po 2 minutach zwolnimy miejsce dla innych."
        />
      </form>
    </SheetStep>
  );
}

// Przez tyle ostatnich sekund licznik i pasek są w kolorze accent.
const LAST_SECONDS = 10;

/** Osobny komponent, żeby co sekundę odświeżał się tylko licznik. Czytnik ekranu go nie ogłasza, bo mówiłby bez przerwy. */
function Countdown({ end }: { end: number }) {
  const seconds = useSecondsUntil(end);
  const isEnding = seconds <= LAST_SECONDS;
  return (
    <div className="relative mt-3.5 flex min-h-touch-min items-center gap-2.5 overflow-hidden rounded-md bg-surface-field px-3.5 pt-1 pb-2 type-body-sm text-text-secondary">
      <IconHourglass aria-hidden size={18} className="shrink-0 text-accent" />
      <p>
        Trzymamy miejsce jeszcze{" "}
        <span className={`font-semibold tabular-nums ${isEnding ? "text-accent" : "text-text"}`}>{formatCountdown(seconds)}</span>
      </p>
      {/* Długość wynika z zegara, więc po odświeżeniu strony pasek od razu ma właściwą. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-hairline">
        <div
          className={`h-full origin-left transition-transform duration-1000 ease-linear ${isEnding ? "bg-accent" : "bg-teal"}`}
          style={{ transform: `scaleX(${seconds / HOLD_SECONDS})` }}
        />
      </div>
    </div>
  );
}
