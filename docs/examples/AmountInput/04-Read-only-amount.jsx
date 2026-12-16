import React, { useState } from "react";
import { Shield } from "lucide-react";
import { AmountInput, AmountBalance } from "../../../src/index.tsx";
import { TokenPicker } from "../../TokenPicker.jsx";

const balances = { BTC: "0.75", ETH: "12.345678", SOL: "42", USDC: "42" };
const quotes = { BTC: "0.0625", ETH: "2.5", SOL: "25", USDC: "5000" };

export default function Example() {
  const [symbol, setSymbol] = useState("BTC");
  return (
    <div className="w-full max-w-[400px]">
      <AmountInput
        label="To"
        variant="output"
        groupDigits
        precision={8}
        readOnly
        value={quotes[symbol]}
        onFocus={(event) => event.target.select()}
        hint="$5,000.00"
        balance={
          <AmountBalance
            tooltip="Private balance"
            icon={<Shield size={12} aria-hidden="true" />}
          >
            {balances[symbol]}
          </AmountBalance>
        }
        asset={<TokenPicker symbol={symbol} onSelect={setSymbol} />}
      />
    </div>
  );
}
