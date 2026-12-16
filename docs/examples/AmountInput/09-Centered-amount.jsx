import React, { useState } from "react";
import { Shield } from "lucide-react";
import {
  AmountInput,
  AmountPresets,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("2.5");
  const available = 10000000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="centered"
        label="You are selling"
        asset="ETH"
        hint={
          <>
            <Shield size={12} aria-hidden="true" />
            10 ETH available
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
