import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [enabled, setEnabled] = useState(false);
  const [limit, setLimit] = useState("250");
  return (
    <div className="grid w-full max-w-96 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />
        Set a custom limit
      </label>
      <AmountInput
        label="Daily limit"
        asset="USD"
        disabled={!enabled}
        value={enabled ? limit : "250"}
        onChange={(event) => setLimit(event.target.value)}
        hint={enabled ? "Custom limit" : "Default limit"}
      />
    </div>
  );
}
