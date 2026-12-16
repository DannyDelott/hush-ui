import React, { useState } from "react";
import { AssetIcon, SearchInput } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const tokens = [
  { symbol: "ETH", name: "Ethereum", src: eth },
  { symbol: "SOL", name: "Solana", src: sol },
  { symbol: "USDC", name: "USD Coin", src: usdc },
];

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = tokens.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-96 gap-4">
      <SearchInput
        aria-label="Search tokens"
        autoComplete="off"
        placeholder="Search by Name or Symbol"
        value={query}
        onValueChange={setQuery}
      />
      <ul className="divide-y divide-sh-tint border-t border-sh-tint">
        {matches.map(({ symbol, name, src }) => (
          <li key={symbol} className="flex items-center gap-3 py-3.5">
            <AssetIcon symbol={symbol} src={src} />
            <div className="grid gap-1">
              <span className="font-medium">{symbol}</span>
              <span className="text-xs text-sh-muted">{name}</span>
            </div>
          </li>
        ))}
      </ul>
      {!matches.length && (
        <p role="status" className="py-8 text-center text-sh-muted">
          No tokens found.
        </p>
      )}
    </div>
  );
}
