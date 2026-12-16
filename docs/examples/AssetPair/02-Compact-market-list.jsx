import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  const quote = { symbol: "USDCx", src: usdc };
  return (
    <ul className="grid divide-y divide-sh-tint">
      {[
        { symbol: "SOL", src: sol, fee: "0.30%" },
        { symbol: "ETH", src: eth, fee: "0.05%" },
        { symbol: "BTC", src: btc, fee: "0.05%" },
      ].map((asset) => (
        <li key={asset.symbol} className="flex items-center gap-3 py-3">
          <span aria-hidden="true">
            <AssetPair first={asset} second={quote} />
          </span>
          <span className="grid gap-1">
            <span className="text-sm font-medium">
              {asset.symbol} / {quote.symbol}
            </span>
            <span className="text-xs leading-[18px] text-sh-muted">
              {asset.fee}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
