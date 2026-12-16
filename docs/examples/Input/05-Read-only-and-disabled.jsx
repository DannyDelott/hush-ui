import React from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <label className="grid gap-2">
        User address (read only)
        <Input
          readOnly
          value="0x1234567890abcdef1234567890abcdef12345678"
          onFocus={(event) => event.target.select()}
        />
      </label>
      <label className="grid gap-2 text-sh-muted">
        Token ID (disabled)
        <Input disabled value="USDC" />
      </label>
    </div>
  );
}
