import React from "react";
import { formatUnits } from "../../../src/format.ts";

export default function Example() {
  const amounts = ["1000000000000000001", "1", "0", "-1", null];
  return (
    <dl className="grid w-full max-w-lg gap-3 text-sm tabular-nums">
      {amounts.map((raw) => (
        <div key={raw ?? "missing"} className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-[var(--sh-muted)]">{raw ?? "Unavailable"}</dt>
          <dd>{formatUnits(raw === null ? null : BigInt(raw), 18)}</dd>
        </div>
      ))}
    </dl>
  );
}
