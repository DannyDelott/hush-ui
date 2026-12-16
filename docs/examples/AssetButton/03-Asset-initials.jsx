import React, { useState } from "react";
import { AssetButton, AssetIcon, Dialog } from "../../../src/index.tsx";

export default function Example() {
  const [symbol, setSymbol] = useState("ALP");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={<AssetIcon symbol={symbol} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {symbol}
      </AssetButton>
      <Dialog title="Select Token" open={open} onOpenChange={setOpen}>
        <div className="flex flex-wrap justify-center gap-2">
          {["ALP", "BRV", "CRN"].map((ticker) => (
            <AssetButton
              key={ticker}
              showChevron={false}
              icon={<AssetIcon symbol={ticker} />}
              aria-pressed={ticker === symbol}
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              {ticker}
            </AssetButton>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
