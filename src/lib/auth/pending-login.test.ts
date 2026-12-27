import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const start = new Date("2026-12-27T12:00:00Z").getTime();
const minutes = (count: number) => count * 60_000;

// Pamięć kroku żyje w module, więc „odświeżenie strony” to wczytanie modułu od nowa.
async function reload() {
  vi.resetModules();
  return import("./pending-login");
}

function fakeStorage() {
  const items = new Map<string, string>();
  return {
    items,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  };
}

beforeEach(() => {
  vi.useFakeTimers({ now: start });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("LG-02: „Wyślij kod ponownie” po 60 s", () => {
  test.each([
    [0, 60],
    [100, 60],
    [18_000, 42],
    [59_900, 1],
    [60_000, 0],
    [minutes(5), 0],
    [-5_000, 60], // zegar telefonu cofnął się
  ])("%i ms po wysłaniu zostaje %i s", async (elapsed, left) => {
    const { secondsToResend } = await reload();
    expect(secondsToResend(start, start + elapsed)).toBe(left);
  });
});

describe("LG-02: pamięć kroku po wyjściu do poczty", () => {
  test("po odświeżeniu wraca ten sam e-mail i czas wysłania, bez kodu", async () => {
    const storage = fakeStorage();
    vi.stubGlobal("sessionStorage", storage);
    (await reload()).savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });

    vi.setSystemTime(start + 20_000);
    const { parsePendingLogin, readPendingLogin } = await reload();
    expect(parsePendingLogin(readPendingLogin())).toEqual({ email: "kasia@poczta.pl", sentAt: start });
    expect([...storage.items.values()]).toEqual([JSON.stringify({ email: "kasia@poczta.pl", sentAt: start })]);
  });

  test("po godzinie znika także z sessionStorage", async () => {
    const storage = fakeStorage();
    vi.stubGlobal("sessionStorage", storage);
    const { readPendingLogin, savePendingLogin } = await reload();
    savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });

    vi.setSystemTime(start + minutes(60) - 1);
    expect(readPendingLogin()).not.toBeNull();
    vi.setSystemTime(start + minutes(60));
    expect(readPendingLogin()).toBeNull();
    expect(storage.items.size).toBe(0);
  });

  test("po dobrym kodzie zapis znika od razu, a krok dopiero razem z formularzem", async () => {
    const storage = fakeStorage();
    vi.stubGlobal("sessionStorage", storage);
    const { forgetSavedLogin, readPendingLogin, savePendingLogin, subscribePendingLogin } = await reload();
    const unsubscribe = subscribePendingLogin(() => {});
    savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });

    forgetSavedLogin();
    expect(storage.items.size).toBe(0);
    expect(readPendingLogin()).not.toBeNull();

    unsubscribe();
    expect(readPendingLogin()).toBeNull();
  });

  test("„Zmień e-mail” czyści zapis", async () => {
    const storage = fakeStorage();
    vi.stubGlobal("sessionStorage", storage);
    const { clearPendingLogin, readPendingLogin, savePendingLogin } = await reload();
    savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });
    clearPendingLogin();
    expect(readPendingLogin()).toBeNull();
    expect(storage.items.size).toBe(0);
  });

  test("uszkodzony zapis jest pomijany", async () => {
    const storage = fakeStorage();
    storage.items.set("teamup-logowanie", "{nie json");
    vi.stubGlobal("sessionStorage", storage);
    expect((await reload()).readPendingLogin()).toBeNull();
  });

  test("bez sessionStorage krok działa do odświeżenia strony", async () => {
    const blocked = () => {
      throw new Error("SecurityError");
    };
    vi.stubGlobal("sessionStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });
    const { clearPendingLogin, readPendingLogin, savePendingLogin } = await reload();
    savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });
    expect(readPendingLogin()).not.toBeNull();
    clearPendingLogin();
    expect(readPendingLogin()).toBeNull();
    savePendingLogin({ email: "kasia@poczta.pl", sentAt: start });
    expect((await reload()).readPendingLogin()).toBeNull();
  });
});
