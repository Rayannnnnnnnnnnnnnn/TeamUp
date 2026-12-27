import { redirect } from "next/navigation";
import { TopBar } from "@/components/game/top-bar";
import { getSessionUserId, loadProfile } from "@/lib/auth/session";
import { LoginForm } from "./login-form";
import { NameForm } from "./name-form";

/**
 * Serwer decyduje, który krok widać:
 * brak sesji → e-mail i kod (LG-01, LG-02); sesja bez Konta → imię (LG-03); sesja i Konto → powrót.
 * Po dobrym kodzie przeglądarka odświeża tę stronę, więc decyzja zapada tu drugi raz.
 */
export async function LoginView({ returnTo }: { returnTo: string }) {
  const userId = await getSessionUserId();
  const profile = userId ? await loadProfile(userId) : null;
  if (profile && profile !== "error") redirect(returnTo);

  return (
    <>
      <TopBar backHref={returnTo} />
      <div className="flex flex-col px-4 pt-banner-pad-top pb-6">
        {profile === "error" ? (
          <p role="alert" className="type-body">Nie udało się wczytać Konta. Odśwież stronę za chwilę.</p>
        ) : userId ? (
          <NameForm returnTo={returnTo} />
        ) : (
          <LoginForm />
        )}
      </div>
    </>
  );
}
