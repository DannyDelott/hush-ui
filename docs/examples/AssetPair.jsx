import React from "react";
import { ArrowRight } from "lucide-react";
import { AssetPair } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-[calc(.75*var(--sh-unit))]">
      <span aria-hidden="true">
        <AssetPair
          first={{ symbol: "ETH", src: eth }}
          second={{ symbol: "USDCx", src: usdc }}
          size="sm"
        />
      </span>
      <h2 className="flex items-center gap-[calc(.5*var(--sh-unit))] text-[22px] leading-[1.2] font-medium tracking-[-.02em] min-[800px]:text-[18px]">
        ETH <ArrowRight size={18} aria-hidden="true" /> USDCx
      </h2>
    </div>
  );
}
