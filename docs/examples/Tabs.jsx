import React, { useState } from "react";
import { Tabs } from "../../src/index.tsx";

export default function Example() {
  const [view, setView] = useState("chart");
  return (
    <Tabs
      label="Assets view"
      value={view}
      onChange={setView}
      items={[
        {
          value: "chart",
          label: "Chart",
          content: (
            <div className="flex items-center justify-center gap-4">
              <svg
                viewBox="0 0 40 40"
                className="size-20 -rotate-90"
                role="img"
                aria-label="60% ETH, 40% USDC"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-sh-muted"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-sh-strong"
                  pathLength="100"
                  strokeDasharray="60 40"
                />
              </svg>
              <span className="tabular-nums">$2,500.00</span>
            </div>
          ),
        },
        {
          value: "list",
          label: "List",
          content: (
            <dl className="grid min-h-20 grid-cols-[1fr_auto] items-center text-sm tabular-nums">
              <dt>ETH</dt>
              <dd>$1,500.00</dd>
              <dt>USDC</dt>
              <dd>$1,000.00</dd>
            </dl>
          ),
        },
      ]}
    />
  );
}
