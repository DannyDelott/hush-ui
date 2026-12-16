import React, { useState } from "react";
import { Popover, Input } from "../../../src/index.tsx";
export default function Example() {
  const [label, setLabel] = useState("Savings");
  return (
    <Popover trigger={label || "Add label"}>
      <label className="grid gap-2">
        Account label
        <Input
          value={label}
          maxLength={18}
          onChange={(event) => setLabel(event.target.value)}
        />
      </label>
    </Popover>
  );
}
