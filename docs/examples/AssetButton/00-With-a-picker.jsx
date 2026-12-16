import React, { useEffect, useRef, useState } from "react";
import { AssetButton, Dialog, SearchInput } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const assets = [
  { symbol: "ETH", name: "Ethereum", icon: eth },
  { symbol: "BTC", name: "Bitcoin", icon: btc },
  { symbol: "SOL", name: "Solana", icon: sol },
  { symbol: "USDC", name: "USD Coin", icon: usdc },
];

export default function AssetExample() {
  const [asset, select] = useState(assets[0]);
  const [query, search] = useState("");
  const [open, setOpen] = useState(false);
  const field = useRef(null);
  useEffect(() => {
    if (open) field.current.focus();
    else search("");
  }, [open]);
  const matches = assets.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <AssetButton
        icon={<img alt="" src={asset.icon} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {asset.symbol}
      </AssetButton>
      <Dialog open={open} onOpenChange={setOpen} title="Select asset">
        <SearchInput
          ref={field}
          aria-label="Search assets"
          placeholder="Search assets"
          value={query}
          onValueChange={search}
        />
        {matches.map((item) => (
          <button
            key={item.symbol}
            className="flex min-h-[70px] w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left hover:bg-[var(--sh-edge)] min-[800px]:min-h-16"
            type="button"
            aria-pressed={item === asset}
            onClick={() => {
              select(item);
              setOpen(false);
            }}
          >
            <img src={item.icon} alt="" width="32" height="32" />
            <span className="flex-1 font-semibold">
              {item.symbol}
              <small className="block font-normal text-[var(--sh-muted)]">
                {item.name}
              </small>
            </span>
            {asset === item && <span aria-hidden="true">✓</span>}
          </button>
        ))}
        {!matches.length && <p role="status">No assets match your search.</p>}
      </Dialog>
    </>
  );
}
