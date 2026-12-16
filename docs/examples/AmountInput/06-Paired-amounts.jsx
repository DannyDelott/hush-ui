import React, { useState } from "react";
import { Shield } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import {
  AmountBalance,
  AmountInput,
  AmountPair,
  AssetButton,
  Button,
  Dialog,
} from "../../../src/index.tsx";

const assets = [
  { symbol: "ETH", icon: eth, balance: "12.345678", amount: "1.25" },
  { symbol: "USDC", icon: usdc, balance: "42", amount: "2500" },
  { symbol: "BTC", icon: btc, balance: "0.5", amount: "0.025" },
];

export default function Example() {
  const [pair, setPair] = useState(assets.slice(0, 2));
  const [picker, setPicker] = useState(null);

  function replace(index, next) {
    setPair(pair.map((item, i) => (i === index ? next : item)));
  }

  return (
    <>
      <AmountPair
        className="max-w-[400px]"
        join="reverse"
        onReverse={() => setPair([pair[1], pair[0]])}
      >
        {pair.map((item, i) => (
          <AmountInput
            key={i}
            label={i === 0 ? "From" : "To"}
            variant={i === 0 ? "default" : "output"}
            groupDigits
            precision={6}
            value={item.amount}
            onChange={(event) =>
              replace(i, { ...item, amount: event.target.value })
            }
            asset={
              <AssetButton
                icon={<img src={item.icon} alt="" />}
                aria-haspopup="dialog"
                onClick={() => setPicker(i)}
              >
                {item.symbol}
              </AssetButton>
            }
            balance={
              <AmountBalance
                tooltip="Private balance"
                icon={<Shield size={12} aria-hidden="true" />}
                aria-label={
                  i === 0 ? `Use maximum ${item.symbol} balance` : undefined
                }
                onClick={
                  i === 0
                    ? () => replace(i, { ...item, amount: item.balance })
                    : undefined
                }
              >
                {item.balance}
              </AmountBalance>
            }
            hint={
              assets.some(
                (asset) =>
                  asset.symbol === item.symbol && asset.amount === item.amount,
              )
                ? "$2,500.00"
                : ""
            }
          />
        ))}
      </AmountPair>
      <Dialog
        title="Select asset"
        open={picker !== null}
        onOpenChange={(open) => !open && setPicker(null)}
      >
        <div className="grid gap-2">
          {assets.map((asset) => (
            <Button
              key={asset.symbol}
              variant="secondary"
              disabled={
                picker !== null && asset.symbol === pair[1 - picker].symbol
              }
              onClick={() => {
                replace(picker, asset);
                setPicker(null);
              }}
            >
              <img src={asset.icon} width="24" height="24" alt="" />
              {asset.symbol}
            </Button>
          ))}
        </div>
      </Dialog>
    </>
  );
}
