import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      variant="receipt"
      summary="Original swap"
      meta="10:25 UTC"
      className="max-w-sm"
    >
      <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Sold</dt>
        <dd>1.25 ETH</dd>
        <dt>Bought</dt>
        <dd>2,500 USDC</dd>
        <dt>Status</dt>
        <dd>Confirmed</dd>
      </dl>
    </Disclosure>
  );
}
