import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const cleanUpExpiredGames = vi.hoisted(() => vi.fn());
vi.mock("@/db/tasks", () => ({ cleanUpExpiredGames }));
const { POST } = await import("./route");

const SECRET = "tajny-sekret-crona";
const call = (authorization?: string) =>
  POST(new Request("https://letsteamup.pl/api/tasks", { method: "POST", headers: authorization ? { authorization } : {} }));

let logs: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  vi.stubEnv("CRON_SECRET", SECRET);
  logs = vi.spyOn(console, "error").mockImplementation(() => {});
  cleanUpExpiredGames.mockReset().mockResolvedValue({ cleaned: 2, failed: 0 });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("Endpoint zadań: sekret", () => {
  test.each([
    ["bez nagłówka", undefined],
    ["zły sekret tej samej długości", `Bearer ${"x".repeat(SECRET.length)}`],
    ["początek sekretu", `Bearer ${SECRET.slice(0, -1)}`],
    ["sekret z dopiskiem", `Bearer ${SECRET}1`],
    ["sam sekret bez Bearer", SECRET],
    ["pusty Bearer", "Bearer "],
  ])("%s: 401 i baza nietknięta", async (_name, authorization) => {
    expect((await call(authorization)).status).toBe(401);
    expect(cleanUpExpiredGames).not.toHaveBeenCalled();
  });

  test.each([undefined, ""])("bez CRON_SECRET na serwerze (%s) odmawia każdemu", async (value) => {
    vi.stubEnv("CRON_SECRET", value);
    for (const authorization of [undefined, "Bearer ", "Bearer undefined", `Bearer ${SECRET}`]) {
      expect((await call(authorization)).status).toBe(401);
    }
    expect(cleanUpExpiredGames).not.toHaveBeenCalled();
  });
});

describe("Endpoint zadań: wynik", () => {
  test("dobry sekret: 200 i same liczby", async () => {
    const response = await call(`Bearer ${SECRET}`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ cleaned: 2, failed: 0 });
  });

  test("błąd jednej Gry: 500, żeby było go widać w historii odpowiedzi", async () => {
    cleanUpExpiredGames.mockResolvedValue({ cleaned: 1, failed: 1 });
    const response = await call(`Bearer ${SECRET}`);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ cleaned: 1, failed: 1 });
  });

  test("awaria bazy: 500, a w logach i odpowiedzi nie ma sekretu ani adresu bazy", async () => {
    cleanUpExpiredGames.mockRejectedValue(Object.assign(new Error("postgres://adres-bazy"), { code: "ECONNREFUSED" }));
    const response = await call(`Bearer ${SECRET}`);
    expect(response.status).toBe(500);
    const seen = JSON.stringify(logs.mock.calls) + (await response.text());
    expect(seen).toContain("ECONNREFUSED");
    expect(seen).not.toContain(SECRET);
    expect(seen).not.toContain("adres-bazy");
  });
});
