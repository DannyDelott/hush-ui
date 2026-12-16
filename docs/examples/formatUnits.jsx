import React, { useState } from "react";
import { Shield } from "lucide-react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AmountBalance, AmountInput, AssetIcon } from "../../src/index.tsx";
import { formatUnits } from "../../src/format.ts";

export default function Example() {
  const [amount, setAmount] = useState("");
  const decimals = 6;
  const balance = formatUnits(1250000n, decimals);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="fixed"
        label="Amount"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={decimals}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        balance={
          <AmountBalance
            icon={<Shield size={10} aria-hidden="true" />}
            aria-label="Use maximum USDC balance"
            tooltip="Private balance"
            onClick={() => setAmount(balance)}
          >
            {balance}
          </AmountBalance>
        }
      />
    </div>
  );
}
