import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure open summary="Receipt details" className="max-w-sm">
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums">
        <dt>Amount</dt>
        <dd>50 USD</dd>
        <dt>Fee</dt>
        <dd>1 USD</dd>
      </dl>
    </Disclosure>
  );
}
