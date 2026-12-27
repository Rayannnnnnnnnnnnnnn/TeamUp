import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const path = (file: string) => fileURLToPath(new URL(file, import.meta.url));

// Testy na prawdziwym Postgresie w Dockerze: npm run test:db. Osobno, żeby npm test działał bez Dockera.
export default defineConfig({
  resolve: {
    alias: {
      "@": path("./src"),
      // Poza Next ten pakiet zawsze rzuca błąd; jego pusta wersja jest właśnie dla kodu serwera.
      "server-only": path("./node_modules/server-only/empty.js"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.dbtest.ts"],
    globalSetup: ["./scripts/baza-testowa.ts"],
    testTimeout: 20_000,
  },
});
