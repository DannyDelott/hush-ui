import React, { useState } from "react";
import { CopyButton, Field } from "../../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState(
    "aleo1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42",
  );
  return (
    <div className="w-full max-w-80 rounded-xl border border-sh-edge bg-sh-panel p-3">
      <Field
        label="Recipient Address"
        hint="This address owns the new position record."
        className="font-mono"
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        trailing={
          address && (
            <CopyButton label="Copy recipient address" value={address} />
          )
        }
      />
    </div>
  );
}
