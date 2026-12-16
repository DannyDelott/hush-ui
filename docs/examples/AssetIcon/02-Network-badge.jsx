import React from "react";
import { AssetIcon } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <AssetIcon
      symbol="USDC"
      src={usdc}
      size="xl"
      network={{ symbol: "Ethereum", src: eth }}
    />
  );
}
