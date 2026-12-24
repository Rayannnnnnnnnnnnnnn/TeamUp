import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

// Strona 404 dla całej aplikacji: nieznany adres albo notFound() w kodzie, np. gdy nie ma takiej Gry.
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[430px] flex-col justify-center gap-3 px-4">
      <p className="type-logo">teamup</p>
      <h1 className="type-title">Nie ma takiej strony</h1>
      <p className="type-body text-text-secondary">
        Sprawdź, czy link jest cały. Jeśli prowadził do Gry, poproś Organizatora o nowy.
      </p>
      <Link href="/" className={buttonClasses("tonal", "mt-3")}>Strona główna</Link>
    </main>
  );
}
