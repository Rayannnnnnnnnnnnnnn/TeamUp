"use client";
// "use client", bo do schowka pisze przeglądarka. Link i pierwszą treść posta dostaje gotowe z serwera.

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { unstable_rethrow } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { getSharePost } from "@/app/gra/[id]/organizer-actions";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

type ShareSheetProps = {
  gameId: string;
  link: string;
  /** Treść posta z chwili wejścia na stronę */
  post: string;
  /** Przycisk otwierający arkusz */
  trigger: ReactNode;
};

type Result = { what: "post" | "link"; state: "copied" | "blocked" } | { what: "post"; state: "unavailable" };

/** Arkusz „Udostępnij Grę” (HU-05). Przy „Kopiuj post” serwer liczy wolne miejsca jeszcze raz (WO-05-2). */
export function ShareSheet({ gameId, link, post: initialPost, trigger }: ShareSheetProps) {
  const [freshPost, setFreshPost] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [isPending, startTransition] = useTransition();
  const postRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (result?.state === "copied") {
      const timeout = setTimeout(() => setResult(null), 2500);
      return () => clearTimeout(timeout);
    }
    if (result?.state === "blocked") {
      const text = result.what === "post" ? postRef.current : linkRef.current;
      if (text) window.getSelection()?.selectAllChildren(text);
    }
  }, [result]);

  function copyPost() {
    // Do pierwszego await ten kod działa jeszcze w trakcie dotknięcia, a tylko wtedy Safari pozwala pisać do schowka.
    startTransition(async () => {
      const request = getSharePost(gameId);
      const isCopied = await writeToClipboard(request);
      let text: string | null = null;
      try {
        text = await request;
      } catch (error) {
        unstable_rethrow(error);
      }
      startTransition(() => {
        if (text) setFreshPost(text);
        setResult({ what: "post", state: !text ? "unavailable" : isCopied ? "copied" : "blocked" } as Result);
      });
    });
  }

  async function copyLink() {
    const isCopied = await writeToClipboard(link);
    setResult({ what: "link", state: isCopied ? "copied" : "blocked" });
  }

  const copied = result?.state === "copied" ? result.what : null;

  return (
    <Sheet
      title="Udostępnij Grę"
      trigger={trigger}
      onOpenChange={() => setResult(null)}
      footer={
        <Button onClick={copyPost} disabled={isPending}>
          {copied === "post" ? <IconCheck aria-hidden size={20} /> : <IconCopy aria-hidden size={20} />}
          {isPending ? "Kopiuję…" : copied === "post" ? "Skopiowano" : "Kopiuj post"}
        </Button>
      }
    >
      <h3 className="mt-3.5 type-body-sm font-semibold">Gotowy post na grupę</h3>
      {/* select-all: jedno przytrzymanie zaznacza cały tekst, gdy schowek jest zablokowany (np. w Messengerze) */}
      <p ref={postRef} className="mt-2 type-secondary wrap-anywhere whitespace-pre-line text-text-secondary select-all">
        {freshPost ?? initialPost}
      </p>
      <p className="mt-2.5 type-helper text-text-muted">Liczba wolnych miejsc jest zawsze z chwili kopiowania.</p>
      <div role="status">
        {result?.state === "blocked" && (
          <p className="mt-2.5 type-helper text-accent-text">Nie udało się skopiować. Przytrzymaj zaznaczony tekst i wybierz Kopiuj.</p>
        )}
        {result?.state === "unavailable" && (
          <p className="mt-2.5 type-helper text-accent-text">Nie udało się sprawdzić wolnych miejsc. Spróbuj ponownie.</p>
        )}
        {copied && <span className="sr-only">{copied === "post" ? "Skopiowano post" : "Skopiowano link"}</span>}
      </div>
      {result?.state === "blocked" && result.what === "link" && (
        <p ref={linkRef} className="mt-2 type-secondary wrap-anywhere select-all">{link}</p>
      )}
      <Button variant="tonal" className="mt-4" onClick={copyLink}>
        {copied === "link" ? <IconCheck aria-hidden size={18} /> : <IconCopy aria-hidden size={18} />}
        {copied === "link" ? "Skopiowano" : "Kopiuj sam link"}
      </Button>
    </Sheet>
  );
}

/**
 * Pisze do schowka tekst, na który trzeba jeszcze poczekać. Safari nie pozwala pisać po czekaniu na serwer, więc
 * write() wołamy od razu, a ClipboardItem dostaje obietnicę tekstu: przeglądarka sama na nią czeka.
 * Zwraca false, gdy schowek jest zablokowany albo go nie ma. Błędu z serwera nie zgłasza: sprawdza go ten, kto pytał.
 */
async function writeToClipboard(value: string | Promise<string | null>): Promise<boolean> {
  const text = Promise.resolve(value).then((result) => {
    if (!result) throw new Error("Brak tekstu do skopiowania");
    return result;
  });
  try {
    if (typeof ClipboardItem !== "undefined") {
      const blob = text.then((result) => new Blob([result], { type: "text/plain" }));
      // Gdy write() odmówi od razu, nikt już nie czeka na blob, a jego błąd nie ma trafić do konsoli.
      blob.catch(() => {});
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
      return true;
    }
  } catch {
    // Starsze przeglądarki mają ClipboardItem, ale nie przyjmują obietnicy: próbujemy zwykłym sposobem.
  }
  try {
    await navigator.clipboard.writeText(await text);
    return true;
  } catch {
    return false;
  }
}
