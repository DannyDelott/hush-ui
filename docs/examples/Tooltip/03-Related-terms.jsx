import { Info } from "lucide-react";
import React from "react";
import { Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="flex flex-wrap gap-6">
      {[
        [
          "Position Value",
          "$1,250.50",
          "The value of your positions at current pool prices.",
        ],
        [
          "Position Funds",
          "$32.15",
          "The amount you can collect from your positions.",
        ],
      ].map(([name, amount, help]) => (
        <div key={name}>
          <dt className="flex items-center gap-1 text-xs text-sh-muted">
            {name}
            <Tooltip label={help}>
              <button
                type="button"
                className="sh-info"
                aria-label={"About " + name}
              >
                <Info size={11} aria-hidden="true" />
              </button>
            </Tooltip>
          </dt>
          <dd className="text-xl font-medium tabular-nums">{amount}</dd>
        </div>
      ))}
    </dl>
  );
}
