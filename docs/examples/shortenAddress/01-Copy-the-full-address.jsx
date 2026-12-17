import React, { useState } from "react";
import { CopyButton, Input, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const [manual, setManual] = useState(false);
  return (
    <div className="grid w-full max-w-72 gap-2">
      <CopyButton
        variant="field"
        label="Copy wallet address"
        value={address}
        displayValue={shortenAddress(address, 10, 8)}
        onCopyError={() => setManual(true)}
        onCopy={() => setManual(false)}
      />
      {manual && (
        <label className="grid gap-2 text-sm text-sh-muted">
          Copy the selected address manually.
          <Input
            variant="code"
            readOnly
            autoFocus
            value={address}
            onFocus={(event) => event.target.select()}
            className="min-w-0"
          />
        </label>
      )}
    </div>
  );
}
