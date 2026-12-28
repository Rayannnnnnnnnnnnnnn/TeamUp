import { IconArrowBackUp, IconArrowLeft, IconArrowRight, IconCopy, IconFlag, IconSearch } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Segmented } from "@/components/ui/segmented";
import { Sheet } from "@/components/ui/sheet";
import { StatusChip } from "@/components/ui/status-chip";
import { Switch } from "@/components/ui/switch";
import { TextField } from "@/components/ui/text-field";
import { CodeFieldExamples } from "./code-field-examples";
import { SheetIconExamples } from "./sheet-icon-examples";
import { SlideExamples } from "./slide-examples";

// Strona pomocnicza dla dewelopera: wszystkie warianty komponentów z src/components/ui.
// Teksty są przykładowe, wzięte z hi-fi w docs/ekrany/. W produkcji zwraca 404.

export const metadata: Metadata = { title: "Komponenty – TeamUp (dev)" };

function Section({ id, title, source, children }: { id: string; title: string; source: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-b border-hairline pt-block-top pb-block-bottom">
      <h2 id={id} className="type-section">{title}</h2>
      <p className="mt-1 type-label text-text-muted">wzorzec: {source}</p>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}

export default function KomponentyPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex max-w-[430px] flex-col px-4 pb-12">
      <header className="border-b border-hairline pt-block-top pb-block-bottom">
        <p className="type-logo">teamup</p>
        <h1 className="mt-3 type-title">Komponenty</h1>
        <p className="mt-2 type-secondary text-text-secondary">
          Warianty z <code>src/components/ui</code>. Zasady: <code>docs/design-system.md</code>.
        </p>
      </header>

      <Section id="button" title="Button" source="DG-01, DG-02, SG-06, DG-10">
        <div className="flex gap-3">
          <Button variant="glass" aria-label="Wstecz"><IconArrowLeft aria-hidden size={22} /></Button>
          <Button>Dalej</Button>
        </div>
        <Button disabled>Zapisz się</Button>
        <Button variant="tonal"><IconCopy aria-hidden size={18} />Kopiuj link</Button>
        <Button variant="outline"><IconArrowBackUp aria-hidden size={18} />Wypisz się</Button>
        <div className="flex flex-wrap items-center gap-6">
          <Button variant="selected">Podłącz<IconArrowRight aria-hidden size={16} /></Button>
          <Button variant="link">Zapłacę gotówką na miejscu</Button>
          <Button variant="quiet"><IconFlag aria-hidden size={16} />Zgłoś Grę</Button>
        </div>
        <Link href="/dev/tokeny" className={buttonClasses("tonal")}>Link o wyglądzie przycisku</Link>
      </Section>

      <Section id="textfield" title="TextField" source="SG-03, DG-01, DG-02, DG-03, DG-07">
        <TextField label="Imię" name="imie" placeholder="imię albo ksywka" autoComplete="given-name" />
        <TextField
          label="E-mail"
          name="email"
          type="email"
          placeholder="adres e-mail"
          autoComplete="email"
          helper="Wyślemy kod, żeby potwierdzić zapis. Masz Konto? Wpisz ten sam e-mail."
        />
        <TextField label="E-mail z błędem" name="email-blad" type="email" defaultValue="kasia@" error="Podaj pełny adres, np. kasia@poczta.pl" />
        <TextField label="Obiekt sportowy" name="obiekt" placeholder="Szukaj hali lub boiska" icon={<IconSearch size={18} />} />
        <TextField label="Koszt wynajmu obiektu" name="koszt" inputMode="decimal" defaultValue="400" suffix="zł" />
        <TextField label="Numer telefonu do BLIK-a" name="blik" type="tel" placeholder="numer telefonu" prefix="+48" helper="Widzą go tylko Gracze z Listy Gry." />
        <TextField label="Parking" name="parking" optional placeholder="np. gdzie zaparkować i czy płatny" />
        <TextField label="Jak wejść na obiekt" name="wejscie" optional multiline placeholder="np. którędy wejść, gdzie szatnia, czy trzeba się wpisać na portierni" />
        <TextField label="Pole wyłączone" name="wylaczone" defaultValue="Hala Wisła" disabled />
      </Section>

      <Section id="codefield" title="CodeField" source="SG-04, LG-02, DG-09">
        <CodeFieldExamples />
      </Section>

      <Section id="segmented" title="Segmented" source="DG-01, SG-03">
        <Segmented
          legend="Rodzaj składu"
          name="sklad"
          defaultValue="mixed"
          options={[
            { value: "mixed", label: "Mieszany" },
            { value: "women", label: "Damski" },
            { value: "men", label: "Męski" },
          ]}
        />
        <Segmented
          legend="Jak zapłacisz"
          name="platnosc"
          defaultValue="blik"
          options={[
            { value: "blik", label: "BLIK" },
            { value: "cash", label: "Gotówka" },
          ]}
        />
      </Section>

      <Section id="switch" title="Switch" source="DG-02, DG-03">
        <Switch label="Też gram" description="Dla innych zostanie 11 miejsc." name="gram" defaultChecked />
        <Switch label="Gotówka na miejscu" name="gotowka" />
        <Switch label="Przełącznik nieaktywny" name="nieaktywny" disabled />
      </Section>

      <Section id="checkbox" title="Checkbox" source="DG-02, SG-03">
        <div>
          <Checkbox label="Obiekt przyjmuje kartę Multisport" name="obiekt-karta" defaultChecked />
          <Checkbox
            label="Mam kartę Multisport"
            description="Zapłacisz 30,00 zł. Kartę pokażesz przy wejściu na obiekt."
            name="karta"
          />
          <Checkbox label="Checkbox nieaktywny" name="karta-nieaktywna" disabled />
        </div>
      </Section>

      <Section id="statuschip" title="StatusChip" source="SG-06, SG-07, SG-08, SG-09">
        <ul className="flex flex-col gap-3">
          <li><StatusChip status="confirmed" /></li>
          <li><StatusChip status="to_pay" /></li>
          <li><StatusChip status="awaiting_confirmation" /></li>
          <li><StatusChip status="not_confirmed" /></li>
          <li><StatusChip status="to_refund" /></li>
        </ul>
      </Section>

      <Section id="slide" title="SlideToConfirm" source="OG-01">
        <SlideExamples />
      </Section>

      <Section id="sheet" title="Sheet" source="SG-03, MG-07">
        <Sheet
          title="Zapisz się na Grę"
          trigger={<Button variant="tonal">Otwórz arkusz</Button>}
          footer={<Button>Dalej</Button>}
        >
          <div className="mt-4 flex flex-col gap-4">
            <TextField label="Imię" name="arkusz-imie" placeholder="imię albo ksywka" autoComplete="given-name" />
            <TextField
              label="E-mail"
              name="arkusz-email"
              type="email"
              placeholder="adres e-mail"
              autoComplete="email"
              helper="Wyślemy kod, żeby potwierdzić zapis. Masz Konto? Wpisz ten sam e-mail."
            />
            <Segmented
              legend="Jak zapłacisz"
              name="arkusz-platnosc"
              defaultValue="blik"
              options={[
                { value: "blik", label: "BLIK" },
                { value: "cash", label: "Gotówka" },
              ]}
            />
            <Checkbox
              label="Mam kartę Multisport"
              description="Zapłacisz 30,00 zł. Kartę pokażesz przy wejściu na obiekt."
              name="arkusz-karta"
            />
          </div>
        </Sheet>
        <Sheet
          title="Krótki arkusz"
          description="Z opisem pod tytułem i bez pól."
          trigger={<Button variant="link">Otwórz krótki arkusz</Button>}
          footer={<Button>Rozumiem</Button>}
        />
        <SheetIconExamples />
      </Section>
    </main>
  );
}
