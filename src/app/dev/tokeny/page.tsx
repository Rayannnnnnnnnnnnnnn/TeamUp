import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Strona pomocnicza dla dewelopera: podgląd tokenów z src/app/globals.css.
// Wszystko czyta zmienne CSS na żywo, więc zmiana tokenu od razu widać tutaj.
// W produkcji zwraca 404.

export const metadata: Metadata = { title: "Tokeny – TeamUp (dev)" };

// Grupy kolorów wg docs/design-system.md › Kolor – role.
const colorGroups: { role: string; tokens: string[] }[] = [
  { role: "Grafit (podstawa)", tokens: ["bg", "surface-card", "surface-field", "field-border", "hairline", "group-border"] },
  { role: "Tekst", tokens: ["text", "text-secondary", "text-muted"] },
  {
    role: "Teal z logo",
    tokens: ["banner-top", "banner-mid", "banner-bottom", "on-banner", "on-banner-muted", "teal", "selected-top", "selected-bottom", "slot-empty", "ball-base"],
  },
  { role: "Koral z logo", tokens: ["accent", "accent-text", "focus"] },
  { role: "Kreda", tokens: ["primary-top", "primary-mid", "primary-end", "on-primary"] },
  { role: "Szkło", tokens: ["glass-bar", "glass-card", "glass-fill", "overlay"] },
];

// Klasy muszą stać tu w całości (nie sklejane), żeby Tailwind je znalazł i wygenerował.
const typeStyles: { className: string; spec: string; sample: string }[] = [
  { className: "type-clock-xl", spec: "Soniano 80", sample: "19:30" },
  { className: "type-clock-lg", spec: "Soniano 64", sample: "19:30" },
  { className: "type-counter", spec: "Soniano 24", sample: "9/12" },
  { className: "type-title", spec: "Onest 28/500", sample: "Gra utworzona" },
  { className: "type-state", spec: "Onest 24/500", sample: "Czeka na potwierdzenie" },
  { className: "type-logo", spec: "Onest 20/700", sample: "teamup" },
  { className: "type-section", spec: "Instrument Sans 22/600", sample: "Lista gry" },
  { className: "type-price", spec: "Instrument Sans 28/600", sample: "50,00 zł" },
  { className: "type-value", spec: "Instrument Sans 16/600", sample: "Zostały 3 miejsca" },
  { className: "type-body", spec: "Instrument Sans 16", sample: "Zażółć gęślą jaźń – Gracz na Liście rezerwowej" },
  { className: "type-body-sm", spec: "Instrument Sans 15", sample: "BLIK albo gotówka · zwrot do 3 h przed Grą" },
  { className: "type-secondary", spec: "Instrument Sans 14", sample: "Okres zwrotu kończy się 15.12, 16:30" },
  { className: "type-label", spec: "Instrument Sans 13/500", sample: "twoja wpłata" },
  { className: "type-helper", spec: "Instrument Sans 13", sample: "Po wypisaniu miejsce trafi do Listy rezerwowej." },
  { className: "type-button", spec: "Instrument Sans 17/700", sample: "Zapisz się" },
  { className: "type-button-sm", spec: "Instrument Sans 16/600", sample: "Podłącz" },
];

const gradients: { className: string; label: string; textClass: string }[] = [
  { className: "bg-banner", label: "baner Gry", textClass: "text-on-banner" },
  { className: "bg-primary", label: "przycisk główny", textClass: "text-on-primary" },
  { className: "bg-selected", label: "wybrana opcja", textClass: "text-on-banner" },
];

function ColorPalette() {
  return (
    <div className="flex flex-col gap-6">
      {colorGroups.map((group) => (
        <div key={group.role}>
          <h3 className="type-label text-text-muted">{group.role.toLowerCase()}</h3>
          <ul className="mt-2 grid grid-cols-3 gap-3">
            {group.tokens.map((token) => (
              <li key={token} className="flex flex-col gap-1">
                <span
                  aria-hidden
                  className="block h-14 rounded-md border border-group-border"
                  style={{ background: `var(--${token})` }}
                />
                <code className="type-helper break-all text-text-secondary">{token}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function TokenyPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex max-w-[430px] flex-col px-4 pb-12">
      <header className="pt-block-top pb-block-bottom border-b border-hairline">
        <p className="type-logo">teamup</p>
        <h1 className="type-title mt-3">Tokeny</h1>
        <p className="type-secondary mt-2 text-text-secondary">
          Podgląd z <code>src/app/globals.css</code>. Opis ról: <code>docs/design-system.md</code>.
        </p>
      </header>

      <section className="pt-block-top pb-block-bottom border-b border-hairline" aria-labelledby="kolory">
        <h2 id="kolory" className="type-section">Kolory</h2>
        <p className="type-label mt-4 text-text-muted">motyw ciemny (MVP)</p>
        <div className="mt-3">
          <ColorPalette />
        </div>
        <div data-theme="light" className="mt-6 rounded-lg bg-bg p-4 text-text">
          <p className="type-label text-text-muted">motyw jasny (na później)</p>
          <div className="mt-3">
            <ColorPalette />
          </div>
        </div>
      </section>

      <section className="pt-block-top pb-block-bottom border-b border-hairline" aria-labelledby="typografia">
        <h2 id="typografia" className="type-section">Typografia</h2>
        <ul className="mt-4 flex flex-col gap-5">
          {typeStyles.map((style) => (
            <li key={style.className} className="flex flex-col gap-1">
              <span className="type-label text-text-muted">
                <code>{style.className}</code> · {style.spec}
              </span>
              <span className={`${style.className} tabular-nums`}>{style.sample}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-block-top pb-block-bottom" aria-labelledby="gradienty">
        <h2 id="gradienty" className="type-section">Gradienty</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {gradients.map((g) => (
            <li key={g.className} className={`${g.className} ${g.textClass} flex h-20 flex-col justify-center rounded-lg px-4`}>
              <code className="type-value">{g.className}</code>
              <span className="type-secondary">{g.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
