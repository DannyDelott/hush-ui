import React, { useState } from "react";
import { AssetButton, Button } from "../../../src/index.tsx";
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
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {symbol || "Select asset"}
      </AssetButton>
      {open && (
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(icons).map((ticker) => (
            <Button
              key={ticker}
              size="sm"
              variant="secondary"
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              <img alt="" src={icons[ticker]} width="18" height="18" />
              {ticker}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
