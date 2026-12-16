import React from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <label className="grid gap-2">
        Reference (read only)
        <Input
          readOnly
          value="TX-48291"
          onFocus={(event) => event.target.select()}
        />
      </label>
      <label className="grid gap-2 text-[var(--sh-muted)]">
        Memo (disabled)
        <Input disabled placeholder="Unavailable" />
      </label>
    </div>
  );
}
