import React, { useState } from "react";
import { AssetButton } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const icons = { ETH: eth, BTC: btc, USDC: usdc };

export default function Example() {
  const [asset, setAsset] = useState("ETH");
  return (
    <div className="grid justify-items-center gap-4">
      <div
        role="group"
        aria-label="Quick selection"
        className="flex flex-wrap justify-center gap-2"
      >
        {Object.entries(icons).map(([symbol, src]) => (
          <AssetButton
            key={symbol}
            icon={<img alt="" src={src} />}
            showChevron={false}
            aria-pressed={asset === symbol}
            onClick={() => setAsset(symbol)}
          >
            {symbol}
          </AssetButton>
        ))}
      </div>
      <output className="text-sm text-[var(--sh-muted)]">
        Selected asset: {asset}
      </output>
    </div>
  );
}
