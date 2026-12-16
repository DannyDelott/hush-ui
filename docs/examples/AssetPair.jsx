import React from "react";
import { AssetPair } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <AssetPair
      first={{ symbol: "ETH", src: eth }}
      second={{ symbol: "USDC", src: usdc }}
      size="lg"
    />
  );
}
