import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { SheetBall, sheetClasses } from "@/components/ui/sheet-surface";
import { safeReturnPath } from "@/lib/auth/return-path";
import { LoginCard } from "./login-card";
import { LoginView } from "./login-view";

// Logowanie (trasa "/logowanie?wroc=/gra/…"): jeden adres na trzy kroki LG-01, LG-02 i LG-03.
// Wygląda jak arkusz z SG-04, ale to zwykła strona. Piłka jest statyczna, a karta dochodzi z serwera.

export const metadata: Metadata = { title: "Logowanie – TeamUp", robots: { index: false } };

// Na Androidzie klawiatura zmniejsza stronę, zamiast ją zasłaniać, więc karta z przyciskiem jest nad nią.
// iOS tego nie zna: tam przeglądarka sama przewija do pola.
export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export default function LoginPage({ searchParams }: PageProps<"/logowanie">) {
  return (
    <main className="flex min-h-dvh flex-col">
      <p className="mx-auto flex h-topbar-h w-full max-w-[430px] shrink-0 items-center px-4 type-logo">teamup</p>
      {/* Piłka jest wyższa niż arkusz i bez przycięcia wydłużałaby stronę. clip, a nie hidden:
          przy hidden przeglądarka przewijałaby arkusz w środku po ustawieniu fokusu w polu. */}
      <div className={`relative mt-auto overflow-clip ${sheetClasses}`}>
        <SheetBall />
        <Suspense fallback={<LoginCard title="Logowanie" returnTo="/" footer={<div className="h-button-h" />} />}>
          {searchParams.then(({ wroc }) => (
            <LoginView returnTo={safeReturnPath(wroc)} />
          ))}
        </Suspense>
      </div>
    </main>
  );
}
