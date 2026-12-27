import { redirect } from "next/navigation";
import { buttonClasses } from "@/components/ui/button";
import { loginHref } from "@/lib/auth/return-path";
import { getSessionUserId, loadProfile } from "@/lib/auth/session";
import { LoginCard } from "./login-card";
import { LoginForm } from "./login-form";
import { NameForm } from "./name-form";

/**
 * Serwer decyduje, który krok widać:
 * brak sesji → e-mail i kod (LG-01, LG-02); sesja bez Konta → imię (LG-03); sesja i Konto → powrót.
 * Po dobrym kodzie finishLogin (actions.ts) odświeża tę stronę, więc osoba bez Konta dostaje krok z imieniem.
 */
export async function LoginView({ returnTo }: { returnTo: string }) {
  const userId = await getSessionUserId();
  if (!userId) return <LoginForm returnTo={returnTo} />;

  const profile = await loadProfile(userId);
  if (profile === "error") {
    return (
      <LoginCard
        title="Nie udało się wczytać Konta"
        description="To problem po naszej stronie. Spróbuj ponownie za chwilę."
        returnTo={returnTo}
        // Zwykły <a>, bo ma wczytać stronę od nowa
        footer={<a href={loginHref(returnTo)} className={buttonClasses()}>Spróbuj ponownie</a>}
      />
    );
  }
  if (!profile) return <NameForm returnTo={returnTo} />;
  redirect(returnTo);
}
