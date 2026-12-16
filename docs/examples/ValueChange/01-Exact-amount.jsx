import React, { useState } from "react";
import { Button, ValueChange, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [units, setUnits] = useState(1000000000000000000n);
  return (
    <div className="grid justify-items-center gap-3">
      <span className="text-sm text-sh-muted">Amount received</span>
      <ValueChange value={units}>{formatUnits(units, 18)} ETH</ValueChange>
      <Button onClick={() => setUnits(units + 1n)}>Add one base unit</Button>
    </div>
  );
}
