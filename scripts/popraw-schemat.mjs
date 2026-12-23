// Porządkuje wynik `drizzle-kit pull`. Uruchamia go `npm run db:pull`.
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const folder = "src/db";
const plik = `${folder}/schema.ts`;
let schemat = readFileSync(plik, "utf8");

// 1. Generator wskazuje tabelę auth.users, ale jej nie opisuje. Gotowy opis ma drizzle-orm.
if (schemat.includes("[users.id]")) {
  schemat = schemat
    .replaceAll("[users.id]", "[usersInAuth.id]")
    .replace(
      'import { sql } from "drizzle-orm"\n',
      'import { sql } from "drizzle-orm"\n' +
        'import { authUsers as usersInAuth } from "drizzle-orm/supabase"\n\n' +
        "export { usersInAuth }\n",
    );
}

// 2. Gra i Seria wskazują na siebie nawzajem, więc TypeScript nie wywnioskuje ich typów.
//    Jawny typ zwracany przerywa to koło.
schemat = schemat
  .replaceAll("(table) => [", "(table): PgTableExtraConfigValue[] => [")
  .replace("import { pgTable, ", "import { pgTable, type PgTableExtraConfigValue, ");

// 3. Nieużywany import, na który narzeka lint.
if (schemat.split("AnyPgColumn").length === 2) {
  schemat = schemat.replace("type AnyPgColumn, ", "");
}

writeFileSync(plik, "// Plik generowany: npm run db:pull. Nie edytuj ręcznie.\n" + schemat);

// 4. Własna migracja Drizzle jest zbędna: źródłem prawdy jest supabase/migrations.
rmSync(`${folder}/meta`, { recursive: true, force: true });
for (const nazwa of readdirSync(folder)) {
  if (/^\d{4}_.*\.sql$/.test(nazwa)) rmSync(`${folder}/${nazwa}`);
}
