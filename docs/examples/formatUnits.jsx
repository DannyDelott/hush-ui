import React, { useId, useState } from "react";
import { formatUnits } from "../../src/format.ts";

export default function Example() {
  const id = useId();
  const [decimals, setDecimals] = useState(6);
  return (
    <div className="grid gap-3 text-center">
      <label htmlFor={id}>
      1250000 base units · {decimals} decimals
      </label>
      <input id={id}
        type="range"
        min="0"
        max="9"
        value={decimals}
        onChange={(event) => setDecimals(event.target.valueAsNumber)}
      />
      <output htmlFor={id} className="text-[26px]">{formatUnits(1250000n, decimals)}</output>
    </div>
  );
}
