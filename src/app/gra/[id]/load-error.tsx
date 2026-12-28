/** Zamiast treści strony, gdy baza nie odpowiada. */
export function LoadError() {
  return (
    <p role="alert" className="px-4 pt-banner-pad-top type-body">
      Nie udało się wczytać Gry. Spróbuj ponownie za chwilę.
    </p>
  );
}
