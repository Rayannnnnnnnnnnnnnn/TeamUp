import { describe, expect, test } from "vitest";
import { loginHref, safeReturnPath } from "./return-path";

describe("LG-02, LG-03: powrót po zalogowaniu", () => {
  test.each(["/", "/gra/5b0c2f1e-7a44-4d0a-9c31-0a1b2c3d4e02", "/gra/abc?zapis=1#lista", "/moje-gry"])(
    "%s to ścieżka w TeamUp, więc zostaje bez zmian",
    (path) => expect(safeReturnPath(path)).toBe(path),
  );

  test.each([
    ["pełny adres", "https://obca.pl/gra/1"],
    ["adres bez protokołu", "//obca.pl"],
    ["ukośnik wsteczny", "/\\obca.pl"],
    ["dwa ukośniki wsteczne", "\\\\obca.pl"],
    ["tabulator w środku", "/\t/obca.pl"],
    ["nowa linia w środku", "/\n/obca.pl"],
    ["kropka, która po uproszczeniu daje //", "/.//obca.pl"],
    ["wyjście w górę, które daje //", "/gra/..//obca.pl"],
    ["zły port", "//obca.pl:abc"],
    ["javascript:", "javascript:alert(1)"],
    ["ścieżka bez ukośnika", "gra/1"],
    ["pusty tekst", ""],
  ])("%s: wraca na stronę główną", (_, value) => expect(safeReturnPath(value)).toBe("/"));

  test("brak adresu albo dwa adresy naraz: strona główna", () => {
    expect(safeReturnPath(undefined)).toBe("/");
    expect(safeReturnPath(null)).toBe("/");
    expect(safeReturnPath(["/gra/1", "/gra/2"])).toBe("/");
  });

  test("powrót na samo logowanie zapętliłby drogę", () => {
    expect(safeReturnPath("/logowanie")).toBe("/");
    expect(safeReturnPath("/logowanie?wroc=/gra/1")).toBe("/");
    expect(safeReturnPath("/gra/../logowanie")).toBe("/");
  });

  test("obca domena w parametrze ścieżki nie szkodzi: to nadal adres w TeamUp", () => {
    expect(safeReturnPath("/gra/1?z=https://obca.pl")).toBe("/gra/1?z=https://obca.pl");
  });

  test("link do logowania pamięta ścieżkę razem z parametrami", () => {
    const href = loginHref("/gra/1?a=1&b=2");
    expect(new URL(href, "http://x").searchParams.get("wroc")).toBe("/gra/1?a=1&b=2");
    expect(loginHref("/")).toBe("/logowanie");
    expect(loginHref("https://obca.pl")).toBe("/logowanie");
  });
});
