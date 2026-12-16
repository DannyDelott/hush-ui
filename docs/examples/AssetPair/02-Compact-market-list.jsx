import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import dai from "cryptocurrency-icons/svg/color/dai.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import link from "cryptocurrency-icons/svg/color/link.svg";

export default function Example() {
  const quote = { symbol: "USDC", src: usdc };
  return (
    <ul className="grid gap-3">
      {[
        { symbol: "DAI", src: dai },
        { symbol: "ETH", src: eth },
        { symbol: "LINK", src: link },
      ].map((asset) => (
        <li key={asset.symbol} className="flex items-center gap-3">
          <AssetPair first={asset} second={quote} size="sm" />
          {asset.symbol} / {quote.symbol}
        </li>
      ))}
    </ul>
  );
}
