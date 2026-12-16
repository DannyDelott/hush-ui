import React, { useRef, useState } from "react";
import { AssetButton, Input, IconButton } from "../src/index.tsx";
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
        className="asset-picker"
        aria-label="Select asset"
        onClose={() => search("")}
      >
        <header>
          <strong>Select asset</strong>
          <IconButton
            aria-label="Close"
            variant="ghost"
            onClick={() => dialog.current.close()}
          >
            ×
          </IconButton>
        </header>
        <Input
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
            type="button"
            aria-pressed={item === asset}
            onClick={() => {
              select(item);
              dialog.current.close();
            }}
          >
            <img src={item.icon} alt="" width="32" height="32" />
            <span>
              {item.symbol}
              <small>{item.name}</small>
            </span>
            {asset === item && <span aria-hidden="true">✓</span>}
          </button>
        ))}
        {!matches.length && <p role="status">No assets match your search.</p>}
      </dialog>
    </>
  );
}
