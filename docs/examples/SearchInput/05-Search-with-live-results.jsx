import React, { useState } from "react";

import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { SearchInput } from "../../../src/index.tsx";

const sol = "./tokens/sol.png";

const assets = [
  { name: "Bitcoin", symbol: "BTC", src: btc },
  { name: "Ethereum", symbol: "ETH", src: eth },
  { name: "Solana", symbol: "SOL", src: sol },
];

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = assets.filter(({ name, symbol }) =>
    (name + " " + symbol).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-96 gap-3">
      <SearchInput
        variant="picker"
        aria-label="Search tokens"
        placeholder="Search by Name or Symbol"
        autoComplete="off"
        value={query}
        onValueChange={setQuery}
      />
      <div role="status" className="divide-y divide-sh-tint">
        {matches.map(({ name, symbol, src }) => (
          <div key={symbol} className="flex min-h-14 items-center gap-3 py-3">
            <img src={src} alt="" width="32" height="32" />
            <span className="font-medium">
              {symbol}
              <small className="block font-normal text-sh-muted">{name}</small>
            </span>
          </div>
        ))}
        {!matches.length && (
          <p className="py-12 text-center text-sh-muted">No tokens found.</p>
        )}
      </div>
    </div>
  );
}
