import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <label className="flex min-h-[52px] w-full max-w-96 items-center gap-3 rounded-[20px] border border-transparent bg-sh-fill px-4 py-3 focus-within:border-sh-field-line">
      <span className="shrink-0 text-[13px] text-sh-muted">1 SOL =</span>
      <NumericInput
        aria-label="Price"
        precision={2}
        value={value}
        onValueChange={setValue}
        placeholder="1.0"
        className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-xl font-medium tabular-nums"
      />
      <span className="text-sm font-medium text-sh-action">USDC</span>
    </label>
  );
}
