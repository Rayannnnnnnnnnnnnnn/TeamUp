/** Nagłówek Listy Gry z licznikiem zajętych miejsc. Czytnik ekranu dostaje tę liczbę słowami od listy, która go używa. */
export function SpotCounter({ taken, maxPlayers }: { taken: number; maxPlayers: number }) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="type-section">Lista gry</h2>
      <p aria-hidden className="type-counter">
        <span className="text-accent">{taken}</span>
        <span className="text-text-muted">/{maxPlayers}</span>
      </p>
    </div>
  );
}
