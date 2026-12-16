import React, { useState } from "react";
import { formatUnits } from "../../src/index.tsx";

export default function Example() {
  const [decimals, setDecimals] = useState(6);
  return (
    <label className="grid gap-3 text-center">
      1250000 base units · {decimals} decimals
      <input
        type="range"
        min="0"
        max="9"
        value={decimals}
        onChange={(event) => setDecimals(event.target.valueAsNumber)}
      />
      <output className="text-[26px]">{formatUnits(1250000n, decimals)}</output>
    </label>
  );
}
