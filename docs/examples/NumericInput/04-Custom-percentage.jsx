import React, { useId, useState } from "react";
import { Chip, NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("50");
  const errorId = useId();
  const percent = Number(value);
  const invalid =
    value !== "" &&
    (!Number.isInteger(percent) || percent < 1 || percent > 100);

  return (
    <div className="grid w-full max-w-96 gap-[calc(.75*var(--sh-unit))]">
      <div
        role="group"
        aria-label="Percentage presets"
        className="flex gap-[calc(.375*var(--sh-unit))]"
      >
        {[25, 50, 75, 100].map((preset) => (
          <Chip
            key={preset}
            className="h-[calc(2.75*var(--sh-unit))] min-w-0 flex-1 justify-center"
            pressed={percent === preset}
            onPressedChange={() => setValue(String(preset))}
          >
            {preset}%
          </Chip>
        ))}
      </div>
      <label className="flex min-h-11 items-center gap-[calc(.5*var(--sh-unit))] rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] text-sh-strong tabular-nums hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line has-[[aria-invalid=true]]:border-sh-error">
        <NumericInput
          aria-label="Custom percentage"
          aria-describedby={invalid ? errorId : undefined}
          aria-invalid={invalid}
          placeholder="Custom"
          precision={2}
          value={value}
          onValueChange={setValue}
          className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 placeholder:text-sh-muted"
        />
        <span aria-hidden="true">%</span>
      </label>
      {invalid && (
        <p id={errorId} role="alert" className="font-light text-sh-error">
          Enter a whole number from 1% to 100%.
        </p>
      )}
    </div>
  );
}
