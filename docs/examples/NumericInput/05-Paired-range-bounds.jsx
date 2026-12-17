import React, { useState } from "react";
import { NumericInput, Text, formatUnits } from "../../../src/index.tsx";

function Bound({ label, initial }) {
  const [value, setValue] = useState(initial);
  const [whole, fraction = ""] = value.split(".");
  const offset = BigInt(whole + fraction.padEnd(12, "0")) - 100n * 10n ** 12n;

  return (
    <label className="block min-w-0 rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] py-[calc(.625*var(--sh-unit))] hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line">
      <Text variant="caption" muted className="flex justify-between gap-2">
        {label}
        {value && value !== "." && (
          <span className="truncate tabular-nums" aria-hidden="true">
            {(offset > 0n ? "+" : "") + formatUnits(offset, 12) + "%"}
          </span>
        )}
      </Text>
      <NumericInput
        aria-label={label}
        value={value}
        onValueChange={setValue}
        precision={12}
        className="mt-[calc(.25*var(--sh-unit))] block min-h-[calc(2*var(--sh-unit))] min-w-0 rounded-none border-0 bg-transparent p-0 font-[family-name:var(--sh-mono,var(--sh-default-mono))] min-[800px]:text-[18px] font-medium text-sh-text"
      />
    </label>
  );
}

export default function Example() {
  return (
    <div
      role="group"
      aria-label="Range relative to 100"
      className="grid w-full max-w-96 gap-[calc(.5*var(--sh-unit))] min-[800px]:grid-cols-2"
    >
      <Bound label="Min" initial="90" />
      <Bound label="Max" initial="110" />
    </div>
  );
}
