import React, { useRef, useState } from "react";
import { AssetButton, Input, IconButton } from "../../src/index.tsx";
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
  const dialog = useRef(null);
  const field = useRef(null);
  const matches = assets.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <AssetButton
        icon={<img alt="" src={asset.icon} />}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          field.current.focus();
        }}
      >
        {asset.symbol}
      </AssetButton>
      <dialog
        ref={dialog}
        className="m-auto h-dvh max-h-full w-full max-w-full bg-[var(--sh-track)] px-5 pb-5 text-[var(--sh-text)] backdrop:bg-black/60 min-[800px]:h-auto min-[800px]:w-[440px] min-[800px]:rounded-3xl"
        aria-label="Select asset"
        onClose={() => search("")}
      >
        <header className="flex h-20 items-center justify-between min-[800px]:h-[72px]">
          <strong className="text-lg">Select asset</strong>
          <IconButton
            className="text-2xl"
            aria-label="Close"
            variant="ghost"
            onClick={() => dialog.current.close()}
          >
            ×
          </IconButton>
        </header>
        <Input
          className="mb-3"
          type="search"
          ref={field}
          aria-label="Search assets"
          placeholder="Search assets"
          value={query}
          onChange={(event) => search(event.target.value)}
        />
        {matches.map((item) => (
          <button
            key={item.symbol}
            className="flex min-h-[70px] w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left hover:bg-[var(--sh-edge)] min-[800px]:min-h-16"
            type="button"
            aria-pressed={item === asset}
            onClick={() => {
              select(item);
              dialog.current.close();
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
      </dialog>
    </>
  );
}
