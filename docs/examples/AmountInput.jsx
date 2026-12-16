import React, { useState } from "react";
import { Shield } from "lucide-react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import {
  AmountBalance,
  AmountInput,
  AssetButton,
  Button,
  Dialog,
} from "../../src/index.tsx";

const available = { ETH: "3.5", BTC: "0.75", SOL: "20" };
const icons = { BTC: btc, ETH: eth, SOL: sol };

export default function Example() {
  const [amount, setAmount] = useState("1.25");
  const [symbol, setSymbol] = useState("ETH");
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        precision={8}
        groupDigits
        balance={
          <AmountBalance
            icon={<Shield size={12} aria-hidden="true" />}
            aria-label={"Use maximum " + symbol + " balance"}
            tooltip="Available balance"
            onClick={() => setAmount(available[symbol])}
          >
            {available[symbol]}
          </AmountBalance>
        }
        asset={
          <AssetButton
            icon={<img src={icons[symbol]} alt="" />}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            {symbol}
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
                if (name !== symbol) setAmount("");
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
