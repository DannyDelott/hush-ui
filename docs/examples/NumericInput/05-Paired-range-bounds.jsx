import React, { useState } from "react";
import { NumericInput, Text, formatUnits } from "../../../src/index.tsx";

function Bound({ label, initial }) {
  const [value, setValue] = useState(initial);
  const [whole, fraction = ""] = value.split(".");
  const offset = BigInt(whole + fraction.padEnd(12, "0")) - 100n * 10n ** 12n;

  return (
    <NumericInput
      variant="bound"
      leading={
        <Text variant="caption" muted className="flex justify-between gap-2">
          {label}
          {value && value !== "." && (
            <span className="truncate tabular-nums" aria-hidden="true">
              {(offset > 0n ? "+" : "") + formatUnits(offset, 12) + "%"}
            </span>
          )}
        </Text>
      }
      aria-label={label}
      value={value}
      onValueChange={setValue}
      precision={12}
    />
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
