import React, { useState } from "react";
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [names, setNames] = useState(["Solana", "Bitcoin", "Ethereum"]);
  return (
    <div className="grid justify-items-center gap-3">
      <Dropdown
        trigger="Sort by name"
        items={[
          { label: "Ascending", onSelect: () => setNames([...names].sort()) },
          {
            label: "Descending",
            onSelect: () => setNames([...names].sort().reverse()),
          },
        ]}
      />
      <output className="text-sm">{names.join(" · ")}</output>
    </div>
  );
}
