import React, { useState } from "react";
import { Field } from "../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState("");
  return (
    <div className="w-full max-w-96">
      <Field
        label="Recipient Address"
        hint="This wallet will own the position."
        className="font-[family-name:var(--sh-mono,var(--sh-default-mono))] text-base leading-normal min-[800px]:text-sm min-[800px]:leading-normal"
        value={address}
        onChange={(event) => setAddress(event.target.value.trim())}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
