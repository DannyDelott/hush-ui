import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <label className="flex min-h-11 w-full max-w-96 items-center gap-[calc(.75*var(--sh-unit))] rounded-[20px] border border-transparent bg-sh-fill px-[var(--sh-unit)] py-[calc(.75*var(--sh-unit))] hover:bg-sh-hover hover:border-sh-tint focus-within:border-sh-field-line">
      <span className="shrink-0 text-[13px] leading-[1.2] text-sh-muted min-[800px]:text-[calc(.75*var(--sh-unit))]">
        1 SOL =
      </span>
      <NumericInput
        aria-label="Price"
        precision={2}
        value={value}
        onValueChange={setValue}
        placeholder="1.0"
        className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-[family-name:var(--sh-mono,var(--sh-default-mono))] text-base leading-normal font-medium text-sh-text min-[800px]:text-[20px] tabular-nums"
      />
      <span className="shrink-0 text-sm leading-normal font-medium text-sh-label">
        USDC
      </span>
    </label>
  );
}
