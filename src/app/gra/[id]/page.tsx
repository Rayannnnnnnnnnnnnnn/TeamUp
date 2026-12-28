import type { Metadata } from "next";
import { Suspense } from "react";
import { TopBar } from "@/components/game/top-bar";
import { getGameState } from "@/lib/game-state";
import { linkPreview } from "@/lib/link-preview";
import { GameSkeleton } from "./game-skeleton";
import { GameView } from "./game-view";
import { loadGame } from "./load-game";
import { ShareIcon } from "./organizer-view";

// Strona Gry (trasa "/gra/[id]"): dla Gracza, osoby niezapisanej i Organizatora. Pasek jest statyczny, a reszta dochodzi z bazy
// przy każdym wejściu; do tego czasu widać szkielet w układzie SG-01.

// Tytuł karty i podgląd linku w Messengerze (R15). Dla robota Facebooka Next czeka z odpowiedzią na te dane.
export async function generateMetadata({ params }: PageProps<"/gra/[id]">): Promise<Metadata> {
  const { id } = await params;
  const game = await loadGame(id);
  if (game === null) return { title: "Nie ma takiej Gry – TeamUp" };
  if (game === "error") return { title: "Gra – TeamUp" };

  const { title, description } = linkPreview({ ...game, state: getGameState({ ...game, now: new Date() }) });
  return {
    title: `${title} – TeamUp`,
    description,
    openGraph: {
      title,
      description,
      siteName: "TeamUp",
      locale: "pl_PL",
      type: "website",
      // Ścieżki zamienia na pełne adresy https metadataBase z layout.tsx
      url: `/gra/${id}`,
      images: [{ url: "/grafika/podglad-linku.png", width: 1200, height: 630, alt: "TeamUp – amatorskie Gry sportowe" }],
    },
  };
}

export default function GamePage({ params }: PageProps<"/gra/[id]">) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[430px] flex-col">
      <TopBar
        backHref="/"
        action={
          <Suspense>
            {params.then(({ id }) => (
              <ShareIcon id={id} />
            ))}
          </Suspense>
        }
      />
      <Suspense fallback={<GameSkeleton />}>
        {params.then(({ id }) => (
          <GameView id={id} />
        ))}
      </Suspense>
    </main>
  );
}
