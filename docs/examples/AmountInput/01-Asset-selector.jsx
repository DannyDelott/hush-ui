import React, { useState } from "react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import {
  AmountInput,
  AssetButton,
  Button,
  Dialog,
} from "../../../src/index.tsx";

const icons = { BTC: btc, ETH: eth, SOL: sol };

export default function Example() {
  const [symbol, setSymbol] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        defaultValue="2"
        asset={
          <AssetButton
            icon={symbol && <img src={icons[symbol]} alt="" />}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            {symbol || "Select asset"}
          </AssetButton>
        }
      />
      <Dialog title="Select asset" open={open} onOpenChange={setOpen}>
        <div className="grid gap-2">
          {Object.entries(icons).map(([name, icon]) => (
            <Button
              key={name}
              variant="secondary"
              aria-pressed={name === symbol}
              onClick={() => {
                setSymbol(name);
                setOpen(false);
              }}
            >
              <img src={icon} width="24" height="24" alt="" />
              {name}
            </Button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
