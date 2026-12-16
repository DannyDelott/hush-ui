import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const [inverse, setInverse] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-2">
      <button
        type="button"
        className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-sh-action hover:text-sh-strong"
        onClick={() => setInverse((value) => !value)}
      >
        {inverse ? "1 USDC = 0.0005 ETH" : "1 ETH = 2,000 USDC"}
        <ArrowLeftRight size={14} aria-hidden="true" />
      </button>
      <Disclosure variant="details" summary="Swap Details">
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
          <dt>Price Impact</dt>
          <dd>0.01%</dd>
          <dt>Swap Fee</dt>
          <dd>0.05%</dd>
          <dt>Network Fee</dt>
          <dd>0.02 USDC</dd>
        </dl>
      </Disclosure>
    </div>
  );
}
