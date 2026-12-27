// Endpoint zadań (tabela ARCH-3): Supabase Cron woła go co minutę. Zadania w tabelach cron opisuje
// migracja cron_wygasle_zapisy. Tylko POST, więc zwykłe wejście przeglądarką dostaje 405.
import { errorCode } from "@/db/error-code";
import { cleanUpExpiredGames } from "@/db/tasks";
import { hasCronSecret } from "@/lib/cron-secret";

export async function POST(request: Request) {
  if (!hasCronSecret(request)) return Response.json({ error: "unauthorized" }, { status: 401 });

  try {
    const result = await cleanUpExpiredGames();
    // 500 także przy częściowym błędzie: wtedy widać go w odpowiedziach zapisanych w bazie.
    return Response.json(result, { status: result.failed > 0 ? 500 : 200 });
  } catch (error) {
    console.error("Zadania: błąd bazy", errorCode(error));
    return Response.json({ error: "database" }, { status: 500 });
  }
}
