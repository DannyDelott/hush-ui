import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const icons = { ETH: eth, SOL: sol, USDC: usdc };

export default function Example() {
  const [selected, setSelected] = useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <div
        role="group"
        aria-label="Token shortcuts"
        className="flex flex-wrap justify-center gap-2"
      >
        {Object.entries(icons).map(([symbol, src]) => (
          <Chip
            key={symbol}
            className="min-h-11"
            onClick={() => setSelected(symbol)}
          >
            <img src={src} alt="" width={24} height={24} />
            {symbol}
          </Chip>
        ))}
      </div>
      <output className="text-sm text-sh-muted">
        {selected ? "Selected token: " + selected : "Select token"}
      </output>
    </div>
  );
}
