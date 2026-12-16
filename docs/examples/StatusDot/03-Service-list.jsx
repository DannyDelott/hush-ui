import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3">
      <dt>Wallet</dt>
      <dd>
        <StatusDot label="Connected" tone="success" />
      </dd>
      <dt>Network</dt>
      <dd>
        <StatusDot label="Delayed" tone="warning" />
      </dd>
      <dt>Price feed</dt>
      <dd>
        <StatusDot label="Offline" tone="error" />
      </dd>
    </dl>
  );
}
