import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AmountInput, AssetIcon, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("New Position");
  return (
    <div className="w-full max-w-96">
      <Tabs
        label="Liquidity action"
        value={value}
        onChange={setValue}
        items={["New Position", "Increase"].map((label) => ({
          value: label,
          label,
          content: (
            <AmountInput
              variant="fixed"
              label={label + " amount"}
              asset="ETH"
              icon={<AssetIcon src={eth} symbol="ETH" size="sm" />}
              precision={8}
            />
          ),
        }))}
      />
    </div>
  );
}
