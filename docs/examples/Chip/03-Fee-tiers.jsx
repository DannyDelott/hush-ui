import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [fee, setFee] = useState("0.05%");
  return (
    <fieldset className="w-full max-w-96">
      <legend className="mb-2 px-1 text-[13px] text-sh-muted">Fee tier</legend>
      <div className="flex gap-[calc(var(--sh-unit)*0.5)]">
        {["0.05%", "0.3%", "1%"].map((rate) => (
          <Chip
            key={rate}
            className="h-[calc(var(--sh-unit)*2.75)] flex-1"
            pressed={rate === fee}
            onPressedChange={() => setFee(rate)}
          >
            {rate}
          </Chip>
        ))}
      </div>
    </fieldset>
  );
}
