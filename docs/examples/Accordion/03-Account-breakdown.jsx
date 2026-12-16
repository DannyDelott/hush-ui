import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="grid max-w-sm gap-2">
      <Disclosure variant="inset" summary="USDC balance" meta="1,250 USDC" open>
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Private</dt>
          <dd>1,000 USDC</dd>
          <dt>Public</dt>
          <dd>250 USDC</dd>
        </dl>
      </Disclosure>
      <Disclosure variant="inset" summary="SOL balance" meta="60 SOL">
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Private</dt>
          <dd>45 SOL</dd>
          <dt>Public</dt>
          <dd>15 SOL</dd>
        </dl>
      </Disclosure>
    </Accordion>
  );
}
