import React, { useState } from "react";
import { Shield } from "lucide-react";
import { AmountInput, AmountBalance } from "../../src/index.tsx";
import { TokenPicker } from "../TokenPicker.jsx";

const available = { ETH: "12.345678", BTC: "0.75", SOL: "42", USDC: "42" };

export default function Example() {
  const [amount, setAmount] = useState("1.25");
  const [symbol, setSymbol] = useState("ETH");
  return (
    <div className="w-full max-w-[400px]">
      <AmountInput
        label="Amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        precision={8}
        groupDigits
        balance={
          <AmountBalance
            icon={<Shield size={12} aria-hidden="true" />}
            aria-label={"Use maximum " + symbol + " balance"}
            tooltip="Available balance"
            onClick={() => setAmount(available[symbol])}
          >
            {available[symbol]}
          </AmountBalance>
        }
        hint={amount === "1.25" && symbol === "ETH" ? "$2,500.00" : ""}
        asset={
          <TokenPicker
            symbol={symbol}
            onSelect={(next) => {
              if (next !== symbol) setAmount("");
              setSymbol(next);
            }}
          />
        }
      />
    </div>
  );
}
