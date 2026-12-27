import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

const GAME = "gra-1";
const values = { name: "Kasia", email: "kasia@poczta.pl", paymentMethod: "cash" as const, hasMultisport: true };

let items: Map<string, string>;
beforeEach(() => {
  items = new Map();
  vi.stubGlobal("sessionStorage", {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  });
});
afterEach(() => vi.unstubAllGlobals());

// Pamięć żyje w module, więc „odświeżenie strony” to wczytanie modułu od nowa.
async function reload() {
  vi.resetModules();
  const signup = await import("./saved-signup");
  return { ...signup, read: () => signup.parseSavedSignup(signup.readSavedSignup(GAME)) };
}

describe("WO-15-5: okno „Czas minął” po upływie 2 minut", () => {
  test("po powrocie z poczty okno jeszcze nie było, a wpisane dane są", async () => {
    (await reload()).saveSignup(GAME, values);
    expect((await reload()).read()).toEqual({ values, timeUpSeen: false });
  });

  test("pokazane okno zostaje na ekranie, ale po odświeżeniu już nie wraca", async () => {
    const page = await reload();
    page.saveSignup(GAME, values);
    page.markTimeUpShown(GAME);
    expect(page.read()?.timeUpSeen).toBe(false);
    expect((await reload()).read()).toEqual({ values, timeUpSeen: true });
  });

  test("po zamknięciu okna formularz dalej ma wpisane dane", async () => {
    const page = await reload();
    page.saveSignup(GAME, values);
    page.closeTimeUp(GAME);
    expect(page.read()).toEqual({ values, timeUpSeen: true });
  });

  test("kolejne trzymane miejsce ma znowu swoje okno", async () => {
    const page = await reload();
    page.saveSignup(GAME, values);
    page.closeTimeUp(GAME);
    page.saveSignup(GAME, values);
    expect(page.read()?.timeUpSeen).toBe(false);
  });

  test("po zapisie na Grę dane znikają z przeglądarki", async () => {
    const page = await reload();
    page.saveSignup(GAME, values);
    page.forgetSignup(GAME);
    expect(page.read()).toBeNull();
    expect(items.size).toBe(0);
  });

  test("dane jednej Gry nie trafiają do drugiej", async () => {
    const page = await reload();
    page.saveSignup("gra-2", values);
    expect(page.read()).toBeNull();
  });

  test("bez sessionStorage okno działa do odświeżenia strony", async () => {
    const blocked = () => {
      throw new Error("SecurityError");
    };
    vi.stubGlobal("sessionStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });
    const page = await reload();
    page.saveSignup(GAME, values);
    expect(page.read()).toEqual({ values, timeUpSeen: false });
    expect((await reload()).read()).toBeNull();
  });

  test("uszkodzony zapis jest pomijany", async () => {
    items.set(`teamup-zapis-${GAME}`, "{nie json");
    expect((await reload()).read()).toBeNull();
  });
});
