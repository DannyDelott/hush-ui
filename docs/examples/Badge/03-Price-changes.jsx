import React from "react";
import { Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid w-full max-w-80 grid-cols-[1fr_auto] items-center gap-3 tabular-nums">
      <dt>ETH / USDC</dt>
      <dd className="flex flex-wrap items-center justify-end gap-2">
        2,500.00
        <Badge tone="success" className="min-h-0! bg-transparent! p-0!">
          +2.41%
        </Badge>
      </dd>
      <dt>SOL / USDC</dt>
      <dd className="flex flex-wrap items-center justify-end gap-2">
        53.6833
        <Badge tone="error" className="min-h-0! bg-transparent! p-0!">
          −0.86%
        </Badge>
      </dd>
    </dl>
  );
}
