import React, { useState } from "react";
import { Shield } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import {
  AmountInput,
  AmountBalance,
  AmountPair,
  AssetIcon,
} from "../../../src/index.tsx";

export default function Example() {
  const [ethAmount, setEthAmount] = useState("1.25");
  const [amount, setAmount] = useState("75");
  const belowMinimum = BigInt(amount.split(".")[0]) < 100n;
  return (
    <div className="w-full max-w-96">
      <AmountPair join="plus">
        <AmountInput
          variant="fixed"
          label="ETH deposit"
          asset="ETH"
          balance={
            <AmountBalance
              icon={<Shield size={10} aria-hidden="true" />}
              aria-label="Use maximum ETH balance"
              tooltip="Private balance"
              onClick={() => setEthAmount("2.50")}
            >
              2.50
            </AmountBalance>
          }
          icon={<AssetIcon symbol="ETH" src={eth} size="sm" />}
          groupDigits
          precision={6}
          value={ethAmount}
          onChange={(event) => setEthAmount(event.target.value)}
          hint={<span className="sr-only">Available 2.50 ETH</span>}
        />
        <AmountInput
          variant="fixed"
          label="USDC deposit"
          asset="USDC"
          balance={
            <AmountBalance
              icon={<Shield size={10} aria-hidden="true" />}
              aria-label="Use maximum USDC balance"
              tooltip="Private balance"
              onClick={() => setAmount("125")}
            >
              125
            </AmountBalance>
          }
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
