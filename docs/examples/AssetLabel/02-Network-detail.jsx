import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AssetLabel, Dialog } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const networks = [
  { symbol: "Ethereum", src: eth },
  { symbol: "Solana", src: sol },
];

export default function Example() {
  const [network, setNetwork] = useState(networks[0]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-sh-edge bg-sh-edge px-[11px] text-sm text-sh-strong hover:border-sh-field-line"
      >
        <AssetLabel symbol="USDC" src={usdc} network={network} size="sm" />
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <Dialog title="Select asset" open={open} onOpenChange={setOpen}>
        {networks.map((item) => (
          <button
            key={item.symbol}
            type="button"
            className="grid min-h-14 w-full cursor-pointer justify-items-start border-b border-sh-edge px-5 py-3.5 text-sm last:border-0 hover:bg-sh-hover"
            onClick={() => {
              setNetwork(item);
              setOpen(false);
            }}
          >
            <AssetLabel symbol="USDC" src={usdc} network={item} size="sm" />
            <span aria-hidden="true" className="pl-8 text-xs text-sh-muted">
              {item.symbol}
            </span>
          </button>
        ))}
      </Dialog>
    </>
  );
}
