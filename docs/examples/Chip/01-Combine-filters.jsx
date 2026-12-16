import React, { useState } from "react";
import { Chip, AssetIcon } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const icons = { ETH: eth, SOL: sol, USDC: usdc };

export default function Example() {
  const [selected, setSelected] = useState(["ETH"]);
  return (
    <div
      role="group"
      aria-label="Filter by asset"
      className="flex flex-wrap gap-2"
    >
      {Object.entries(icons).map(([symbol, src]) => (
        <Chip
          key={symbol}
          className="min-h-11"
          pressed={selected.includes(symbol)}
          onPressedChange={(pressed) =>
            setSelected((current) =>
              pressed
                ? [...current, symbol]
                : current.filter((value) => value !== symbol),
            )
          }
        >
          <span aria-hidden="true">
            <AssetIcon symbol={symbol} src={src} size="sm" />
          </span>
          {symbol}
        </Chip>
      ))}
    </div>
  );
}
