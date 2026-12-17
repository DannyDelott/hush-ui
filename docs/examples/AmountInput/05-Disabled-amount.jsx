import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, AmountInput, Chip } from "../../../src/index.tsx";

export default function Example() {
  const [fullRange, setFullRange] = useState(true);
  const [price, setPrice] = useState("250");
  return (
    <div className="grid w-full max-w-96 gap-3">
      <Chip
        className="h-[calc(2.75*var(--sh-unit))]"
        pressed={fullRange}
        onPressedChange={setFullRange}
      >
        Full Range
      </Chip>
      <AmountInput
        label="Min Price"
        variant="fixed"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={2}
        disabled={fullRange}
        value={fullRange ? "0" : price}
        onChange={(event) => setPrice(event.target.value)}
        hint="USDC per SOL"
      />
    </div>
  );
}
