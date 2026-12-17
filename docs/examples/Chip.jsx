import React, { useState } from "react";
import { Chip } from "../../src/index.tsx";

export default function Example() {
  const [chain, setChain] = useState("All");
  return (
    <div
      role="group"
      aria-label="Filter by chain"
      className="flex flex-wrap gap-[calc(var(--sh-unit)*0.5)]"
    >
      {["All", "Ethereum", "Solana"].map((name) => (
        <Chip
          key={name}
          pressed={name === chain}
          onPressedChange={() => setChain(name)}
        >
          {name}
        </Chip>
      ))}
    </div>
  );
}
