import React, { useState } from "react";
import { Progress } from "../../src/index.tsx";
export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>Wallet sync · {value}%</output>
      <Progress label="Wallet sync" value={value} />
      <input
        type="range"
        className="accent-sh-primary"
        aria-label="Sync percentage"
        value={value}
        onChange={(event) => setValue(event.target.valueAsNumber)}
      />
    </div>
  );
}
