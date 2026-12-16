import React from "react";
import { AssetIcon } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="flex min-h-14 w-full max-w-96 items-center gap-3 px-5 py-3.5">
      <AssetIcon
        symbol="USDC"
        src={usdc}
        size="sm"
        network={{ symbol: "Ethereum", src: eth }}
      />
      <div className="grid flex-1 gap-1">
        <span>USDC</span>
        <span className="text-xs text-[var(--sh-muted)]">Ethereum</span>
      </div>
      <span className="tabular-nums">125.00</span>
    </div>
  );
}
