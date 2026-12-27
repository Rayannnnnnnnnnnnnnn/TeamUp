"use client";
// "use client", bo kod trzyma rodzic pola, a tu rodzicem jest ten przykład.

import { useState } from "react";
import { CodeField } from "@/components/ui/code-field";

export function CodeFieldExamples() {
  const [code, setCode] = useState("482");
  const [wrongCode, setWrongCode] = useState("482913");
  return (
    <>
      <CodeField label="Kod z e-maila" value={code} onChange={setCode} />
      <CodeField label="Kod z błędem" value={wrongCode} onChange={setWrongCode} error="Kod jest nieprawidłowy albo wygasł. Sprawdź cyfry lub wyślij nowy." />
    </>
  );
}
