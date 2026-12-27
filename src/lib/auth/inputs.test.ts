import { describe, expect, test } from "vitest";
import { checkEmail, checkName, cleanCode } from "./inputs";

describe("LG-02: kod z e-maila", () => {
  test.each([
    ["482913", "482913"],
    ["482 913", "482913"],
    [" 482-913\n", "482913"],
    ["Twój kod: 482913", "482913"],
    ["4829137", "482913"],
    ["48a", "48"],
    ["", ""],
  ])("„%s” → „%s”", (text, code) => expect(cleanCode(text)).toBe(code));
});

describe("LG-01: e-mail", () => {
  test("spacje na brzegach (np. z podpowiedzi klawiatury) nie przeszkadzają", () => {
    expect(checkEmail(" kasia@poczta.pl ")).toEqual({ value: "kasia@poczta.pl" });
  });
  test.each(["", "kasia", "kasia@", "kasia@poczta", "kasia @poczta.pl", null])("%s to błąd", (input) => {
    expect(checkEmail(input).error).toBeTruthy();
  });
});

describe("LG-03: imię", () => {
  test("nadmiarowe spacje znikają, polskie litery zostają", () => {
    expect(checkName("  Łukasz   Ż. ")).toEqual({ value: "Łukasz Ż." });
  });
  test.each(["", "   ", "\u200b", "...", null])("„%s” to błąd: nie byłoby co pokazać na liście", (input) => {
    expect(checkName(input).error).toBeTruthy();
  });
  test("najwyżej 40 znaków", () => {
    expect(checkName("a".repeat(40)).value).toHaveLength(40);
    expect(checkName("a".repeat(41)).error).toBeTruthy();
  });
});
