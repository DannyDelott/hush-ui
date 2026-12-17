import React from "react";
import { AssetLabel } from "../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <AssetLabel
      symbol="USDC"
      src={usdc}
      size="sm"
      className="min-h-8 shrink-0 justify-center gap-1.5 rounded-full border border-transparent bg-sh-text/[.04] ps-[7px] pe-2.5 text-sm leading-none font-normal text-sh-strong"
    />
  );
}
