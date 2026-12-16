import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure variant="details" summary="Amount details" className="max-w-sm">
      <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm">
        <dt>Network fee</dt>
        <dd>0.02 USDC</dd>
        <dt>Recipient gets</dt>
        <dd>124.98 USDC</dd>
      </dl>
    </Disclosure>
  );
}
