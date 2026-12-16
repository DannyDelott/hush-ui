import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AmountInput, AmountPair, AssetIcon } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("75");
  const belowMinimum = BigInt(amount.split(".")[0]) < 100n;
  return (
    <div className="w-full max-w-96">
      <AmountPair join="plus">
        <AmountInput
          variant="fixed"
          label="ETH deposit"
          asset="ETH"
          icon={<AssetIcon symbol="ETH" src={eth} size="sm" />}
          groupDigits
          precision={6}
          defaultValue="1.25"
          hint="Available 2.50 ETH"
        />
        <AmountInput
          variant="fixed"
          label="USDC deposit"
          asset="USDC"
          icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
          groupDigits
          precision={6}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={belowMinimum}
          hint={belowMinimum ? "Minimum 100 USDC" : "Minimum met"}
        />
      </AmountPair>
    </div>
  );
}
