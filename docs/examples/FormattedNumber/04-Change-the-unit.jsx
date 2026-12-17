import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Button, FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const [inverted, setInverted] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-sh-muted">Rate</span>
      <Button variant="inline" size="sm" onClick={() => setInverted(!inverted)}>
        <FormattedNumber
          prefix={inverted ? "1 USDC = " : "1 SOL = "}
          value={inverted ? 125n : 80n}
          decimals={inverted ? 4 : 0}
          suffix={inverted ? " SOL" : " USDC"}
        />
        <ArrowLeftRight size={12} aria-hidden="true" />
        <span className="sr-only">Invert rate</span>
      </Button>
    </div>
  );
}
