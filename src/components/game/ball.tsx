import Image from "next/image";
import type { ReactNode } from "react";

/** Piłka na dole strony. Z przyciskiem jest przyklejona do ekranu, bez niego stoi na końcu strony. */
export function Ball({ children }: { children?: ReactNode }) {
  return (
    <div className={`mt-auto h-ball-zone shrink-0 overflow-hidden ${children ? "sticky bottom-0 z-10" : "relative"}`}>
      {/* Na ekranach szerszych niż 390 px obraz się powiększa, a przycina się tylko jego dół */}
      <Image
        src="/grafika/pilka-ciemna.svg"
        alt=""
        width={390}
        height={140}
        loading="eager"
        className="absolute inset-x-0 -bottom-8 h-35 w-full max-w-none object-cover object-top"
      />
      {children && <div className="absolute inset-x-4 bottom-4 flex gap-2.5">{children}</div>}
    </div>
  );
}
