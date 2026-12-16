import React from "react";
import { AmountInput, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const units = 6250000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Total received"
        asset="BTC"
        readOnly
        value={formatUnits(units, 8)}
        hint={units.toString() + " satoshis"}
        onFocus={(event) => event.target.select()}
      />
    </div>
  );
}
