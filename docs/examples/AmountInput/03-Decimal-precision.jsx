import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("4.12");

  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Price"
        variant="fixed"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={2}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint="USDC per SOL · 2 decimal places"
      />
    </div>
  );
}
