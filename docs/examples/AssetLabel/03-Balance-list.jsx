import React from "react";
import { AssetLabel, FormattedNumber } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const balances = [
    { symbol: "BTC", src: btc, value: 12345678n, decimals: 8 },
    { symbol: "ETH", src: eth, value: 2250000000000000000n, decimals: 18 },
  ];
  return (
    <ul className="grid w-full max-w-96 divide-y divide-sh-edge text-sm">
      {balances.map((asset) => (
        <li
          key={asset.symbol}
          className="flex min-h-12 items-center justify-between gap-2 tabular-nums"
        >
          <AssetLabel symbol={asset.symbol} src={asset.src} size="sm" />
          <FormattedNumber value={asset.value} decimals={asset.decimals} />
        </li>
      ))}
    </ul>
  );
}
