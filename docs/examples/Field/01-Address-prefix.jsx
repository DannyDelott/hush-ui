import React from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Withdrawal Address"
        className="font-[family-name:var(--sh-mono,var(--sh-default-mono))] text-base leading-normal min-[800px]:text-sm min-[800px]:leading-normal"
        leading="0x"
        placeholder="40 hexadecimal digits"
        spellCheck={false}
        autoComplete="off"
        hint="The wallet will receive the tokens."
      />
    </div>
  );
}
