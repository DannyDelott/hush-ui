import React, { useState } from "react";
import { RadioGroup, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("BTC");
  const units = 12500000n;
  return (
    <div className="grid justify-items-center gap-4">
      <output className="text-2xl font-medium tabular-nums">
        {formatUnits(units, unit === "BTC" ? 8 : 0)} {unit}
      </output>
      <RadioGroup
        label="Display unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "BTC", label: "BTC" },
          { value: "sats", label: "sats" },
        ]}
      />
    </div>
  );
}
