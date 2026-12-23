import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testy logiki biznesowej: zwykły Node, bez przeglądarki.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
