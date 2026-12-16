import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import {
  AmountInput,
  AmountPresets,
  AssetIcon,
  RadioGroup,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [side, setSide] = useState("buy");
  const [amount, setAmount] = useState("2.5");
  const [total, setTotal] = useState("1250");
  const buying = side === "buy";
  return (
    <div className="grid w-full max-w-96 gap-3">
      <RadioGroup
        label="Side"
        value={side}
        onChange={setSide}
        options={[
          { value: "buy", label: "Buy" },
          { value: "sell", label: "Sell" },
        ]}
      />
      <AmountInput
        variant="centered"
        label={buying ? "You are buying" : "You are selling"}
        asset="ETH"
        tone={buying ? "success" : "default"}
        active={!buying}
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setAmount(formatUnits((10000000n * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
      <AmountInput
        variant="total"
        label={buying ? "You pay" : "You receive"}
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} />}
        tone={buying ? "default" : "success"}
        active={buying}
        groupDigits
        precision={6}
        value={total}
        onChange={(event) => setTotal(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setTotal(formatUnits((5000000000n * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
    </div>
  );
}
