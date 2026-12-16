import React, { useState } from "react";
import { AmountInput, Button, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const balance = 125000000n;
  return (
    <div className="grid w-full max-w-96 gap-3">
      <AmountInput
        label="Amount"
        asset="USDC"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint={formatUnits(balance, 6) + " USDC available"}
      />
      <div className="flex flex-wrap justify-end gap-2">
        {[25, 50, 100].map((percent) => (
          <Button
            key={percent}
            size="sm"
            variant="secondary"
            onClick={() =>
              setAmount(formatUnits((balance * BigInt(percent)) / 100n, 6))
            }
          >
            {percent === 100 ? "Max" : percent + "%"}
          </Button>
        ))}
      </div>
    </div>
  );
}
