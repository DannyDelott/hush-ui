import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const sol = "./tokens/sol.png";

const icons = { ETH: eth, SOL: sol, USDC: usdc };

export default function Example() {
  const [selected, setSelected] = useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <div
        role="group"
        aria-label="Token shortcuts"
        className="flex flex-wrap justify-center gap-[calc(var(--sh-unit)*0.5)]"
      >
        {Object.entries(icons).map(([symbol, src]) => (
          <Chip key={symbol} onClick={() => setSelected(symbol)}>
            <img
              src={src}
              alt=""
              className="size-[calc(var(--sh-unit)*1.25)]"
            />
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
