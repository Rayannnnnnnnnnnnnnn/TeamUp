import { defineConfig } from "drizzle-kit";

// Drizzle tylko odczytuje strukturę bazy (npx drizzle-kit pull).
// Strukturę zmieniają wyłącznie migracje w supabase/migrations (decyzja 167).
process.loadEnvFile(".env.local");

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Brak DATABASE_URL w .env.local");

export default defineConfig({
  dialect: "postgresql",
  schemaFilter: ["public"],
  out: "./src/db",
  dbCredentials: { url },
});
