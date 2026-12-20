// Strona główna (trasa "/"). Server Component: renderuje się na serwerze, bez danych z bazy.
// Tymczasowa – pokazuje, że wdrożenie działa i ma fonty oraz kolory z design systemu.

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-3 px-4">
      <h1 className="type-logo">teamup</h1>
      <p className="type-body text-text-secondary">Aplikacja w budowie</p>
    </main>
  );
}
