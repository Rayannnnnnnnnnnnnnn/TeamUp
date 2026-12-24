import { Block } from "./block";

type ExtraInfoProps = {
  description: string | null;
  entrance: string | null;
  parking: string | null;
  directions: string | null;
  courtSector: string | null;
};

/** Informacje dodatkowe od Organizatora. Bez żadnej z nich blok się nie pokazuje. */
export function ExtraInfo({ description, entrance, parking, directions, courtSector }: ExtraInfoProps) {
  // Etykiety z formularza Dodaj Grę (DG-07)
  const details = [
    { label: "Jak wejść na obiekt", text: entrance },
    { label: "Parking", text: parking },
    { label: "Dojazd", text: directions },
    { label: "Sektor boiska", text: courtSector },
  ].filter(({ text }) => text);

  if (!description && details.length === 0) return null;

  // Teksty wpisuje Organizator. React wstawia je jako zwykły tekst, więc HTML w nich nie zadziała.
  return (
    <Block>
      <h2 className="type-label text-text-muted">informacje dodatkowe</h2>
      {description && <p className="type-body wrap-anywhere whitespace-pre-line">{description}</p>}
      {details.length > 0 && (
        <dl className="flex flex-col gap-3">
          {details.map(({ label, text }) => (
            <div key={label}>
              <dt className="type-secondary text-text-muted">{label}</dt>
              <dd className="type-body wrap-anywhere whitespace-pre-line">{text}</dd>
            </div>
          ))}
        </dl>
      )}
    </Block>
  );
}
