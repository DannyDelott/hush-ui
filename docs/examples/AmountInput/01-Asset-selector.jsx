import React, { useRef, useState } from "react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import { AmountInput, AssetButton, Button } from "../../../src/index.tsx";

const icons = { BTC: btc, ETH: eth, SOL: sol };

export default function Example() {
  const [symbol, setSymbol] = useState("ETH");
  const dialog = useRef(null);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        defaultValue="2"
        asset={
          <AssetButton
            icon={<img src={icons[symbol]} alt="" />}
            aria-haspopup="dialog"
            onClick={() => dialog.current.showModal()}
          >
            {symbol}
          </AssetButton>
        }
      />
      <dialog
        ref={dialog}
        aria-label="Select asset"
        className="m-auto w-64 rounded-3xl bg-[var(--sh-panel)] p-4 text-[var(--sh-text)] backdrop:bg-black/60"
      >
        <form method="dialog" className="grid gap-2">
          {Object.entries(icons).map(([name, icon]) => (
            <Button
              key={name}
              type="submit"
              variant="secondary"
              aria-pressed={name === symbol}
              onClick={() => setSymbol(name)}
            >
              <img src={icon} width="24" height="24" alt="" />
              {name}
            </Button>
          ))}
          <Button type="submit" variant="ghost">
            Cancel
          </Button>
        </form>
      </dialog>
    </div>
  );
}
