import { connection } from "next/server";
import { db } from "@/db";
import { games } from "@/db/schema";

// Liczba Gier z bazy przy każdym wejściu. Wymaga <Suspense> w stronie, która go używa.
export async function GameCount() {
  // Dalszy kod rusza dopiero przy prawdziwym wejściu, nie w czasie budowania.
  // Celowo poza try/catch: Next przerywa tu budowanie strony i musi to zauważyć.
  await connection();

  const count = await countGames();

  if (count === null) {
    return <p className="type-body">Nie udało się połączyć z bazą. Spróbuj ponownie za chwilę.</p>;
  }
  return <p className="type-body">Gry w bazie: {count}</p>;
}

async function countGames(): Promise<number | null> {
  try {
    return await db.$count(games);
  } catch (error) {
    // Do logów serwera trafia tylko kod: treść błędu może zawierać adres bazy.
    console.error("Liczba Gier: błąd bazy", errorCode(error));
    return null;
  }
}

// Drizzle opakowuje błąd sterownika, więc kod bywa dopiero w `cause`.
function errorCode(error: unknown): string {
  const source = error instanceof Error && error.cause ? error.cause : error;
  if (typeof source === "object" && source !== null && "code" in source) return String(source.code);
  return "nieznany";
}
