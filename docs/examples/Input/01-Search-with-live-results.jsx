import React, { useState } from "react";
import { Search } from "lucide-react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import { Input } from "../../../src/index.tsx";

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
      <label className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 text-sh-muted"
          size={14}
          aria-hidden="true"
        />
        <Input
          aria-label="Search tokens"
          placeholder="Search by Name or Symbol"
          className="min-h-[52px] pl-10 text-base"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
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
