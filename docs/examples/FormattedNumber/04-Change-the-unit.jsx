import React, { useState } from "react";
import { FormattedNumber, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("BTC");
  return (
    <div className="grid justify-items-center gap-3">
      <FormattedNumber
        value={12500000n}
        decimals={unit === "BTC" ? 8 : 0}
        suffix={" " + unit}
      />
      <RadioGroup
        label="Unit"
        value={unit}
        onChange={setUnit}
        options={[
          { label: "BTC", value: "BTC" },
          { label: "sats", value: "sats" },
        ]}
      />
    </div>
  );
}
