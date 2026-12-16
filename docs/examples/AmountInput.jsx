import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AmountInput, formatUnits } from "../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("1.25");
  return (
    <div className="w-full max-w-[380px]">
      <AmountInput
        label="Amount"
        asset={
          <span className="flex items-center gap-2">
            <img alt="" src={eth} width={28} height={28} />
            ETH
          </span>
        }
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint={formatUnits(3500000000000000000n, 18) + " ETH available"}
      />
    </div>
  );
}
