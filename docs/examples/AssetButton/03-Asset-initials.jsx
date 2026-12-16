import React, { useState } from "react";
import { AssetButton, Button } from "../../../src/index.tsx";

export default function Example() {
  const [symbol, setSymbol] = useState("ALP");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={
          <span className="grid size-full place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            {symbol[0]}
          </span>
        }
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {symbol}
      </AssetButton>
      {open && (
        <div className="flex flex-wrap justify-center gap-2">
          {["ALP", "BRV", "CRN"].map((ticker) => (
            <Button
              key={ticker}
              size="sm"
              variant={ticker === symbol ? "primary" : "secondary"}
              aria-pressed={ticker === symbol}
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              {ticker}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
