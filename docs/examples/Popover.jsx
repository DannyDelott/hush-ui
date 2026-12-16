import React from "react";
import { Popover } from "../../src/index.tsx";

export default function Example() {
  return (
    <Popover trigger="View breakdown">
      <dl className="grid grid-cols-[1fr_auto] gap-3 text-sm tabular-nums">
        <dt className="text-sh-muted">Subtotal</dt>
        <dd className="text-right">25 USDC</dd>
        <dt className="text-sh-muted">Network fee</dt>
        <dd className="text-right">0.12 USDC</dd>
        <dt className="border-t border-sh-tint pt-3 font-medium">Total</dt>
        <dd className="border-t border-sh-tint pt-3 text-right font-medium">
          25.12 USDC
        </dd>
      </dl>
    </Popover>
  );
}
