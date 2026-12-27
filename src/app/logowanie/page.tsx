import type { Metadata } from "next";
import { Suspense } from "react";
import { TopBar } from "@/components/game/top-bar";
import { safeReturnPath } from "@/lib/auth/return-path";
import { LoginView } from "./login-view";

// Logowanie (trasa "/logowanie?wroc=/gra/…"): jeden adres na trzy kroki LG-01, LG-02 i LG-03.

export const metadata: Metadata = { title: "Logowanie – TeamUp", robots: { index: false } };

export default function LoginPage({ searchParams }: PageProps<"/logowanie">) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[430px] flex-col">
      <Suspense fallback={<LoginFallback />}>
        {searchParams.then(({ wroc }) => (
          <LoginView returnTo={safeReturnPath(wroc)} />
        ))}
      </Suspense>
    </main>
  );
}

function LoginFallback() {
  return (
    <>
      <TopBar backHref="/" />
      <p role="status" className="px-4 pt-banner-pad-top type-body text-text-muted">Wczytuję…</p>
    </>
  );
}
