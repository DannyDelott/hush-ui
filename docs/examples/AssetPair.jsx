import React from "react";
import { ArrowRight } from "lucide-react";
import { AssetPair } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span aria-hidden="true">
        <AssetPair
          first={{ symbol: "ETH", src: eth }}
          second={{ symbol: "USDCx", src: usdc }}
          size="sm"
        />
      </span>
      <h2 className="flex items-center gap-2 text-[22px] font-medium">
        ETH <ArrowRight size={18} aria-hidden="true" /> USDCx
      </h2>
    </div>
  );
}
