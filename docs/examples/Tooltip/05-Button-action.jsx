import React, { useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { IconButton, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  const [reversed, setReversed] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <span>{reversed ? "USDC" : "ETH"}</span>
      <Tooltip label="Reverse the pair">
        <IconButton
          aria-label="Reverse direction"
          variant="secondary"
          onClick={() => setReversed((value) => !value)}
        >
          <ArrowDownUp size={16} aria-hidden="true" />
        </IconButton>
      </Tooltip>
      <span>{reversed ? "ETH" : "USDC"}</span>
    </div>
  );
}
