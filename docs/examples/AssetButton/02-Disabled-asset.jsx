import React from "react";
import { AssetButton } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-2">
      <AssetButton disabled icon={<img alt="" src={usdc} />}>
        USDC
      </AssetButton>
      <span className="text-sm text-[var(--sh-muted)]">
        Unavailable on this network
      </span>
    </div>
  );
}
