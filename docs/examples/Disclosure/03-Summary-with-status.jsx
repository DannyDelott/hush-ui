import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      className="max-w-sm text-sm"
      summary={
        <span className="flex flex-wrap items-center gap-2">
          Original swap details{" "}
          <span className="text-sh-success text-xs">Confirmed</span>
        </span>
      }
    >
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Sold</dt>
        <dd>1.25 ETH</dd>
        <dt>Bought</dt>
        <dd>2,500 USDC</dd>
        <dt>Confirmed</dt>
        <dd>2 minutes ago</dd>
      </dl>
    </Disclosure>
  );
}
