"use client";
// "use client", bo komponentu ikony nie da się przekazać z komponentu serwera do okna w przeglądarce.

import { IconCheck, IconHourglass, IconUsers } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

/** Okna z wynikiem: po jednym na każdy ton ikony. */
export function SheetIconExamples() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Sheet
        icon={{ Icon: IconCheck, tone: "done" }}
        title="Miejsce jest Twoje"
        description="Kwotę i sposób zapłaty masz na Stronie Gry."
        trigger={<Button variant="link">Ikona done</Button>}
        footer={<Button>Przejdź do Gry</Button>}
      />
      <Sheet
        icon={{ Icon: IconHourglass, tone: "neutral" }}
        title="Jesteś już na Liście rezerwowej"
        description="Gdy zwolni się miejsce, wskoczysz na Listę Gry automatycznie."
        trigger={<Button variant="link">Ikona neutral</Button>}
        footer={<Button>Rozumiem</Button>}
      />
      <Sheet
        icon={{ Icon: IconUsers, tone: "problem" }}
        title="Ktoś był szybszy"
        description="Ostatnie miejsce jest już zajęte."
        trigger={<Button variant="link">Ikona problem</Button>}
        footer={<Button>Rozumiem</Button>}
      />
    </div>
  );
}
