import React from "react";
import { Tooltip, formatUnits } from "../../../src/index.tsx";
export default function Example() {
  const exact = formatUnits(123456789n, 8);
  return (
    <Tooltip label={exact + " BTC"}>
      <button
        type="button"
        className="cursor-help tabular-nums text-sh-muted hover:text-sh-strong"
      >
        ≈ 1.23 BTC
      </button>
    </Tooltip>
  );
}
