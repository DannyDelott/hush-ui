import React, { useState } from "react";
import { AssetButton, Dialog } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

const icons = { BTC: btc, ETH: eth };

export default function Example() {
  const [symbol, setSymbol] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={symbol ? <img alt="" src={icons[symbol]} /> : null}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {symbol || "Select token"}
      </AssetButton>
      <Dialog title="Select Token" open={open} onOpenChange={setOpen}>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(icons).map((ticker) => (
            <AssetButton
              key={ticker}
              showChevron={false}
              icon={<img alt="" src={icons[ticker]} />}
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
