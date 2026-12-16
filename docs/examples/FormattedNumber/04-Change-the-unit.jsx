import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const [inverted, setInverted] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-sh-muted">Rate</span>
      <button
        type="button"
        className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded text-right text-sh-label transition-colors duration-150 hover:text-sh-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sh-ring"
        onClick={() => setInverted(!inverted)}
      >
        <FormattedNumber
          prefix={inverted ? "1 USDC = " : "1 SOL = "}
          value={inverted ? 125n : 80n}
          decimals={inverted ? 4 : 0}
          suffix={inverted ? " SOL" : " USDC"}
        />
        <ArrowLeftRight size={12} aria-hidden="true" />
        <span className="sr-only">Invert rate</span>
      </button>
    </div>
  );
}
