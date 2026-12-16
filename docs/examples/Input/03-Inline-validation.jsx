import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState("0x1234");
  const error = useId();
  const invalid = !/^0x[0-9a-f]{40}$/i.test(address);
  return (
    <label className="grid w-full max-w-96 gap-1.5 text-xs text-sh-action">
      Recipient address
      <Input
        className="min-h-12 font-mono text-sm"
        autoComplete="off"
        spellCheck={false}
        value={address}
        aria-invalid={invalid}
        aria-describedby={invalid ? error : undefined}
        onChange={(event) => setAddress(event.target.value.trim())}
      />
      <span className="text-sh-muted">Use an Ethereum address.</span>
      {invalid && (
        <span role="alert" id={error} className="text-sh-error">
          Enter 0x followed by 40 hexadecimal digits.
        </span>
      )}
    </label>
  );
}
