import type { Metadata } from "next";
import { Suspense } from "react";
import { TopBar } from "@/components/game/top-bar";
import { GameSkeleton } from "./game-skeleton";
import { GameView } from "./game-view";

// Strona Gry (trasa "/gra/[id]"), SG-01. Pasek jest statyczny, a reszta dochodzi z bazy przy każdym
// wejściu; do tego czasu widać szkielet o tych samych wymiarach.

export const metadata: Metadata = { title: "Gra – TeamUp" };

export default function GamePage({ params }: PageProps<"/gra/[id]">) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[430px] flex-col">
      <TopBar backHref="/" />
      <Suspense fallback={<GameSkeleton />}>
        {params.then(({ id }) => (
          <GameView id={id} />
        ))}
      </Suspense>
    </main>
  );
}
