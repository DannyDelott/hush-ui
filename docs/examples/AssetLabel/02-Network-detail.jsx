import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import dai from "cryptocurrency-icons/svg/color/dai.svg";

export default function Example() {
  const network = { symbol: "Ethereum", src: eth };
  return (
    <div className="grid justify-items-center gap-2">
      <AssetLabel symbol="DAI" src={dai} network={network} size="lg" />
      <span>Network: {network.symbol}</span>
    </div>
  );
}
