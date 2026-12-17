import React, { useState } from "react";
import { Input, shortenAddress } from "../../../src/index.tsx";

const addresses = [
  "0x1111111111111111111111111111111111110001",
  "0x2222222222222222222222222222222222220002",
];

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = addresses.filter((address) =>
    address.includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-80 gap-3">
      <label className="grid gap-2">
        Filter by address
        <Input
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <output>
        {matches.map((address) => shortenAddress(address)).join(", ") ||
          "No matching addresses."}
      </output>
    </div>
  );
}
