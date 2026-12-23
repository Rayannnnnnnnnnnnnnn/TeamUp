import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as relations from "./relations";
import * as schema from "./schema";

// Jedyne połączenie z bazą (decyzja 167). server-only zatrzyma build, gdy ktoś
// zaimportuje ten plik w komponencie klienta.
const url = process.env.DATABASE_URL;
if (!url) throw new Error("Brak zmiennej DATABASE_URL (zob. .env.example)");

// Samo utworzenie klienta nie łączy się z bazą: robi to dopiero pierwsze zapytanie.
const client = postgres(url, {
  prepare: false, // Transaction pooler nie obsługuje zapytań przygotowanych
  ssl: "require", // bez tego połączenie mogłoby nie być szyfrowane
  max: 5, // na Vercelu działa wiele kopii serwera, więc każda bierze mało połączeń
  connect_timeout: 5, // sekundy
  idle_timeout: 20, // sekundy; nieużywane połączenia wracają do puli
});

export const db = drizzle(client, { schema: { ...schema, ...relations } });
