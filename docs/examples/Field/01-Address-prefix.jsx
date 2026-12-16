import React from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Withdrawal Address"
        className="font-mono text-sm"
        leading="0x"
        placeholder="40 hexadecimal digits"
        spellCheck={false}
        autoComplete="off"
        hint="The wallet will receive the tokens."
      />
    </div>
  );
}
