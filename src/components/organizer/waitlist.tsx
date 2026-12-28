import { Avatar } from "@/components/game/avatar";
import { Block } from "@/components/game/block";
import { formatInProgress, formatPeople } from "@/lib/format";

type WaitlistProps = {
  /** W kolejności czekania */
  people: { name: string; detail: string }[];
  /** Ile osób dopiero potwierdza zapis na Listę rezerwową */
  inProgress: number;
  isOpen: boolean;
};

/** Lista rezerwowa w panelu Organizatora. Bez usuwania (WO-06-9) i bez Wpłat, bo tu jeszcze nikt nie płaci. */
export function Waitlist({ people, inProgress, isOpen }: WaitlistProps) {
  return (
    <Block>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="type-section">Lista rezerwowa</h2>
        <p className="shrink-0 type-secondary text-text-muted">{formatPeople(people.length)}</p>
      </div>
      {isOpen && (
        <p className="-mt-1.5 type-secondary text-text-secondary">
          Gdy zwolni się miejsce, pierwsza osoba wskakuje na Listę Gry automatycznie. Płaci dopiero wtedy.
        </p>
      )}
      <ol className="divide-y divide-hairline">
        {people.map(({ name, detail }, i) => (
          // Imiona mogą się powtarzać, więc kluczem jest miejsce w kolejce.
          <li key={i} className="flex min-h-13 items-center gap-3 py-1.5">
            <span aria-hidden className="w-4.5 shrink-0 type-secondary text-text-muted tabular-nums">{i + 1}.</span>
            <Avatar name={name} />
            <div className="min-w-0 flex-1">
              <p className="type-body wrap-anywhere">{name}</p>
              {detail && <p className="type-helper text-text-muted">{detail}</p>}
            </div>
          </li>
        ))}
      </ol>
      {isOpen && inProgress > 0 && <p className="type-secondary text-text-muted">{formatInProgress(inProgress)}</p>}
    </Block>
  );
}
