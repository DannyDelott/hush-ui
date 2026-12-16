import React from "react";
import { Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid w-full max-w-60 grid-cols-[1fr_auto] items-center gap-3">
      <dt>ETH</dt>
      <dd>
        <Badge tone="success" className="w-full tabular-nums">
          +2.41%
        </Badge>
      </dd>
      <dt>BTC</dt>
      <dd>
        <Badge tone="error" className="w-full tabular-nums">
          −0.86%
        </Badge>
      </dd>
    </dl>
  );
}
