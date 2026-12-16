import React, { useState } from "react";
import { Field } from "../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState("");
  return (
    <div className="w-full max-w-96">
      <Field
        label="Recipient Address"
        hint="This wallet will own the position."
        className="font-mono text-sm"
        value={address}
        onChange={(event) => setAddress(event.target.value.trim())}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
