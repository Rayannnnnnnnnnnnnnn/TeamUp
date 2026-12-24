import { Ball } from "@/components/game/ball";
import { Block } from "@/components/game/block";

/** Szary pasek w miejscu tekstu. Wysokość wiersza podaje rodzic, a rozmiar paska – className. */
function Bar({ className, onBanner = false }: { className: string; onBanner?: boolean }) {
  return <span className={`block rounded-sm ${onBanner ? "bg-glass-fill" : "bg-surface-field"} ${className}`} />;
}

/**
 * Szkielet Strony Gry: te same bloki, odstępy i wysokości co w GameView, żeby treść nie skakała.
 * Zakłada układ z hi-fi SG-01: minimum Graczy, karta Multisport i jeden akapit Informacji dodatkowych.
 */
export function GameSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">Wczytuję Grę…</p>
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="bg-banner px-4 pt-banner-pad-top pb-7.5">
          <div className="flex h-6 items-center"><Bar onBanner className="h-4 w-40" /></div>
          <div className="mt-5 flex h-20 items-center"><Bar onBanner className="h-14 w-52" /></div>
          <div className="-mt-1 flex h-5 items-center"><Bar onBanner className="h-4 w-16" /></div>
          <div className="mt-5 flex h-11 items-center justify-between">
            <div className="flex flex-col gap-2">
              <Bar onBanner className="h-4 w-28" />
              <Bar onBanner className="h-3.5 w-44" />
            </div>
            <span className="h-10 w-28 rounded-pill bg-glass-fill" />
          </div>
        </div>
        <div className="px-4 pb-6">
          <Block>
            <div className="flex h-6 items-center"><Bar className="h-4 w-32" /></div>
            <div className="flex h-6 items-center"><Bar className="h-4 w-36" /></div>
          </Block>
          <Block>
            <div>
              <div className="flex h-[30.8px] items-center"><Bar className="h-6 w-40" /></div>
              <div className="mt-1 flex h-5 items-center"><Bar className="h-3.5 w-56" /></div>
            </div>
            {/* Ramka: trzy wiersze po 44 px (z kreskami) i 2 px odstępu u góry i u dołu */}
            <div className="mt-0.5 h-34 rounded-lg bg-surface-field" />
          </Block>
          <Block>
            <div className="flex h-[26.4px] items-center justify-between"><Bar className="h-5 w-24" /><Bar className="h-5 w-14" /></div>
            <div className="flex justify-between">
              {Array.from({ length: 12 }, (_, i) => <span key={i} className="size-6 rounded-full bg-surface-field" />)}
            </div>
            <div>
              <div className="flex h-6 items-center"><Bar className="h-4 w-36" /></div>
              <div className="mt-0.5 flex h-5 items-center"><Bar className="h-3.5 w-64" /></div>
            </div>
          </Block>
          <Block>
            <div className="flex h-4.5 items-center"><Bar className="h-3 w-32" /></div>
            <div className="flex h-12 flex-col justify-around"><Bar className="h-4 w-full" /><Bar className="h-4 w-1/3" /></div>
          </Block>
          <div className="flex items-center gap-3 pt-5.5 pb-2">
            <span className="size-9 rounded-full bg-surface-field" />
            <Bar className="h-3.5 w-32" />
          </div>
        </div>
      </div>
      <Ball>
        <span aria-hidden className="h-button-h w-full rounded-pill bg-glass-fill" />
      </Ball>
    </>
  );
}
