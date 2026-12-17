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
    <div className="flex flex-wrap items-center justify-center gap-[calc(.75*var(--sh-unit))]">
      <AssetPair first={first} second={second} size="sm" />
      <output className="flex items-center gap-[calc(.5*var(--sh-unit))] text-[22px] leading-[1.2] font-medium tracking-[-.02em] min-[800px]:text-[18px]">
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
