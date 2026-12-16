import React, { useState } from "react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { AssetPair, IconButton } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const [reverse, setReverse] = useState(false);
  const assets = [
    { symbol: "BTC", src: btc },
    { symbol: "ETH", src: eth },
  ];
  const [first, second] = reverse ? assets.reverse() : assets;
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AssetPair first={first} second={second} size="sm" />
      <output className="flex items-center gap-2 text-[22px] font-medium">
        {first.symbol} <ArrowRight size={18} aria-hidden="true" />{" "}
        {second.symbol}
      </output>
      <IconButton
        aria-label="Reverse order"
        variant="secondary"
        onClick={() => setReverse(!reverse)}
      >
        <ArrowLeftRight size={16} aria-hidden="true" />
      </IconButton>
    </div>
  );
}
