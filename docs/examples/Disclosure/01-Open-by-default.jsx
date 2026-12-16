import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure open summary="Swap Details" className="max-w-sm text-sm">
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Price Impact</dt>
        <dd>0.01%</dd>
        <dt>Swap Fee</dt>
        <dd>0.05%</dd>
      </dl>
    </Disclosure>
  );
}
