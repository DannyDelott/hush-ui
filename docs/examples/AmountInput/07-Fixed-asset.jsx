import React, { useState } from "react";
import { Shield } from "lucide-react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AmountBalance, AmountInput, AssetIcon } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="fixed"
        label="USDC amount"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        balance={
          <AmountBalance
            icon={<Shield size={10} aria-hidden="true" />}
            aria-label="Use maximum USDC balance"
            tooltip="Use all available USDC"
            onClick={() => setAmount("1250.05")}
          >
            1,250.05
          </AmountBalance>
        }
      />
    </div>
  );
}
