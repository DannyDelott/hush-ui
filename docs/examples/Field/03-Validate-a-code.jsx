import React, { useState } from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("A2");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Team code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        hint="Use three capital letters."
        error={
          /^[A-Z]{3}$/.test(code) ? undefined : "Enter a code such as ABC."
        }
      />
    </div>
  );
}
