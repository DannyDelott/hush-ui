import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="grid max-w-sm gap-2">
      <Disclosure variant="inset" summary="Savings" meta="1,250 USDC" open>
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Available</dt>
          <dd>1,000 USDC</dd>
          <dt>Reserved</dt>
          <dd>250 USDC</dd>
        </dl>
      </Disclosure>
      <Disclosure variant="inset" summary="Everyday" meta="60 USDC">
        <p className="text-sm">All 60 USDC are available.</p>
      </Disclosure>
    </Accordion>
  );
}
