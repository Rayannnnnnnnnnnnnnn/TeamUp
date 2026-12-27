import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/button";
import { getCurrentPlayer } from "@/lib/auth/session";
import { signOut } from "./logowanie/actions";

// Kto jest zalogowany, z wylogowaniem albo wejściem do logowania. Wymaga <Suspense> w stronie, która go używa.
export async function Account() {
  const player = await getCurrentPlayer();

  if (player === "error") return <p className="type-body">Nie udało się sprawdzić Konta. Odśwież stronę za chwilę.</p>;
  if (!player) return <Link href="/logowanie" className={buttonClasses("tonal")}>Zaloguj się</Link>;
  return (
    <form action={signOut} className="flex flex-wrap items-center gap-x-5">
      <p className="min-w-0 type-body wrap-anywhere">Cześć, {player.name}!</p>
      <Button type="submit" variant="link">Wyloguj się</Button>
    </form>
  );
}
