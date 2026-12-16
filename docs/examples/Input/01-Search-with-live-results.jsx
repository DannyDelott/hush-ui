import React, { useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = ["Bitcoin", "Ethereum", "Solana"].filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Input
        type="search"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div
        role="status"
        className="flex flex-wrap gap-3 px-2 text-sm text-[var(--sh-muted)]"
      >
        {matches.map((name) => (
          <span key={name}>{name}</span>
        ))}
        {!matches.length && "No matches"}
      </div>
    </div>
  );
}
