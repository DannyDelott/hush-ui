import React, { useState } from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("A2");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Referrer code"
        autoComplete="one-time-code"
        spellCheck={false}
        placeholder="Enter referrer code"
        className="font-mono text-sm"
        value={code}
        onChange={(event) => setCode(event.target.value.toUpperCase())}
        hint="Use three capital letters."
        error={
          /^[A-Z]{3}$/.test(code) ? undefined : "Enter a code such as ABC."
        }
      />
    </div>
  );
}
