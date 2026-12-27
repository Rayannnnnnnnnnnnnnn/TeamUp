import { Suspense } from "react";
import { Account } from "./account";
import { GameCount } from "./game-count";

// Strona główna (trasa "/"). Nagłówek jest statyczny, a liczba Gier dochodzi z serwera przy wejściu.
// Tymczasowa – daje wejście do logowania i pokazuje, że wdrożenie działa i ma połączenie z bazą.

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-3 px-4">
      <h1 className="type-logo">teamup</h1>
      <p className="type-body text-text-secondary">Aplikacja w budowie</p>
      <Suspense fallback={<p className="type-body text-text-muted">Sprawdzam liczbę Gier…</p>}>
        <GameCount />
      </Suspense>
      <Suspense fallback={<p className="flex min-h-touch-min items-center type-body text-text-muted">Sprawdzam logowanie…</p>}>
        <Account />
      </Suspense>
    </main>
  );
}
