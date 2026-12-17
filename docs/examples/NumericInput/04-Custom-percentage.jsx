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
            size="md"
            className="flex-1"
            pressed={percent === preset}
            onPressedChange={() => setValue(String(preset))}
          >
            {preset}%
          </Chip>
        ))}
      </div>
      <NumericInput
        trailing="%"
        aria-label="Custom percentage"
        aria-describedby={invalid ? errorId : undefined}
        aria-invalid={invalid}
        placeholder="Custom"
        precision={2}
        value={value}
        onValueChange={setValue}
      />
      {invalid && (
        <p id={errorId} role="alert" className="font-light text-sh-error">
          Enter a whole number from 1% to 100%.
        </p>
      )}
    </div>
  );
}
