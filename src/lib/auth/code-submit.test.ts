import { describe, expect, test } from "vitest";
import { decideCode } from "./code-submit";

describe("LG-02: kod wysyła się sam po szóstej cyfrze", () => {
  test("niepełny kod czeka, a „Potwierdź” mówi, że brakuje cyfr", () => {
    expect(decideCode("48291", null, true)).toBe("wait");
    expect(decideCode("48291", null, false)).toBe("incomplete");
  });

  test("pełny kod: wysyła się sam i przyciskiem", () => {
    expect(decideCode("482913", null, true)).toBe("send");
    expect(decideCode("482913", null, false)).toBe("send");
  });

  test("odrzuconego kodu nie wysyłamy drugi raz, ani sami, ani przyciskiem", () => {
    const last = { code: "482000", rejected: true };
    expect(decideCode("482000", last, true)).toBe("rejected");
    expect(decideCode("482000", last, false)).toBe("rejected");
  });

  test("po zmianie cyfr wysyła się znowu", () => {
    expect(decideCode("482913", { code: "482000", rejected: true }, true)).toBe("send");
  });

  test("po zerwanym połączeniu ten sam kod wysyła tylko „Potwierdź”", () => {
    const last = { code: "482913", rejected: false };
    expect(decideCode("482913", last, true)).toBe("wait");
    expect(decideCode("482913", last, false)).toBe("send");
  });
});
