import React, { useState } from "react";
import { AssetIcon, Card } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const assets = [
  {
    symbol: "ETH",
    src: eth,
    value: "$600.00",
    share: "60%",
    color: "text-sh-action",
  },
  {
    symbol: "USDC",
    src: usdc,
    value: "$400.00",
    share: "40%",
    color: "text-sh-success",
  },
];

export default function Example() {
  const [active, setActive] = useState(null);
  return (
    <Card
      className="flex w-full flex-wrap items-center justify-center gap-6 px-5 py-6 tabular-nums"
      aria-label="Wallet allocation"
      onMouseLeave={() => setActive(null)}
    >
      <div className="relative grid size-40 shrink-0 place-content-center text-center">
        <svg
          className="absolute inset-0 size-full -rotate-90"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          {assets.map((asset, index) => (
            <circle
              key={asset.symbol}
              cx="80"
              cy="80"
              r="67"
              pathLength="100"
              stroke="currentColor"
              strokeWidth="25"
              strokeDasharray={index === 0 ? "59 41" : "39 61"}
              strokeDashoffset={index === 0 ? 0 : -60}
              opacity={active && active !== asset ? 0.35 : 1}
              className={asset.color + " motion-safe:transition-opacity"}
            />
          ))}
        </svg>
        <span className="text-xs text-sh-muted">
          {active?.symbol ?? "Allocation"}
        </span>
        <strong className="font-medium">{active?.value ?? "$1,000.00"}</strong>
      </div>
      <ul className="grid min-w-0 flex-[1_1_12rem] grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3">
        {assets.map((asset) => (
          <li key={asset.symbol}>
            <button
              type="button"
              className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-sh-edge px-4 py-2 text-left sm:min-h-[72px]"
              onMouseEnter={() => setActive(asset)}
              onFocus={() => setActive(asset)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(asset)}
            >
              <AssetIcon src={asset.src} symbol={asset.symbol} />
              <span className="min-w-0 flex-1">
                {asset.symbol}
                <span className="block text-xs text-sh-muted">
                  {asset.value}
                </span>
              </span>
              {asset.share}
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
