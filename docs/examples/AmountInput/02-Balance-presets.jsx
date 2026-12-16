import React, { useState } from "react";
import { Shield } from "lucide-react";
import {
  AmountInput,
  AmountPresets,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const available = 125000000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="centered"
        label="Sell amount"
        asset="USDC"
        hint={
          <>
            <Shield size={12} aria-hidden="true" />
            125 USDC available
          </>
        }
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setAmount(formatUnits((available * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
    </div>
  );
}
