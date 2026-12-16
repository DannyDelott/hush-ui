import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <div className="text-sm text-[var(--sh-muted)]">Total</div>
      <div className="mt-1 text-2xl font-semibold">25.04 USDC</div>
      <details className="mt-4 border-t border-[var(--sh-edge)] pt-2">
        <summary className="cursor-pointer py-3">Fee details</summary>
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Amount</dt>
          <dd>25.00 USDC</dd>
          <dt>Network fee</dt>
          <dd>0.04 USDC</dd>
        </dl>
      </details>
    </Card>
  );
}
