import React, { useId, useState } from "react";
import { Chip, NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("60");
  const help = useId();
  const invalid = Number(value) < 0.01 || Number(value) > 50;
  return (
    <div className="grid w-full max-w-96 gap-2">
      <p className="text-sm text-sh-muted">
        Maximum price movement before a swap stops.
      </p>
      <div
        role="group"
        aria-label="Slippage presets"
        className="grid grid-cols-3 gap-1.5"
      >
        {[0.1, 0.5, 1].map((percent) => (
          <Chip
            key={percent}
            size="lg"
            pressed={Number(value) === percent}
            onPressedChange={() => setValue(String(percent))}
          >
            {percent.toFixed(2)}%
          </Chip>
        ))}
      </div>
      <NumericInput
        variant="percent"
        aria-label="Slippage tolerance"
        precision={2}
        value={value}
        onValueChange={setValue}
        aria-invalid={invalid}
        aria-describedby={help}
      />
      <p
        id={help}
        role={invalid ? "alert" : undefined}
        className={invalid ? "text-sm text-sh-error" : "text-sm text-sh-muted"}
      >
        {invalid
          ? "Enter a value from 0.01% to 50%."
          : "Allowed range 0.01%–50%."}
      </p>
    </div>
  );
}
