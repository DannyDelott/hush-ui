import React from "react";
import { formatUnits } from "../../../src/format.ts";

export default function Example() {
  const amounts = [1000000000000000001n, 1n, 0n, -1n, null];
  return (
    <dl className="grid w-full max-w-lg divide-y divide-sh-tint text-sm tabular-nums">
      {amounts.map((raw) => (
        <div
          key={raw?.toString() ?? "missing"}
          className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3"
        >
          <dt className="text-sh-muted">
            {raw === null ? "Unavailable" : raw.toString() + " wei"}
          </dt>
          <dd>
            {formatUnits(raw, 18)}
            {raw !== null && " ETH"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
