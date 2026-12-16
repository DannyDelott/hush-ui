import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure variant="inset" summary="Details" className="max-w-sm" open>
      <dl className="grid grid-cols-[1fr_auto] gap-1.5 text-sm tabular-nums">
        <dt>Available</dt>
        <dd>150.00 USDC</dd>
        <dt>Reserved</dt>
        <dd>25.00 USDC</dd>
      </dl>
    </Disclosure>
  );
}
