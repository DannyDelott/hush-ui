import React, { useId, useState } from "react";
import { Settings } from "lucide-react";
import {
  Chip,
  IconButton,
  NumericInput,
  Popover,
} from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("1");
  const help = useId();
  const amount = Number(value);
  const valid = amount >= 0.01 && amount <= 50;
  const warning = amount > 5 || amount < 1;
  return (
    <Popover
      size="lg"
      trigger={(props) => (
        <IconButton {...props} aria-label="Slippage" variant="settings">
          <Settings size={15} aria-hidden="true" />
        </IconButton>
      )}
    >
      <div className="flex items-center justify-between text-[calc(.875*var(--sh-unit))] leading-normal text-sh-label tabular-nums">
        <span>Maximum Slippage</span>
        <output>{valid ? amount.toFixed(2) + "%" : "—"}</output>
      </div>
      <p className="mt-5 text-sm leading-[1.4] text-sh-muted">
        Maximum price movement allowed before the swap reverts.
      </p>
      <div
        role="group"
        aria-label="Slippage presets"
        className="mt-2.5 grid grid-cols-3 gap-1.5"
      >
        {[0.1, 0.5, 1].map((percent) => (
          <Chip
            key={percent}
            size="lg"
            pressed={amount === percent}
            onPressedChange={() => setValue(String(percent))}
          >
            {percent.toFixed(2)}%
          </Chip>
        ))}
      </div>
      <div className="mt-2">
        <NumericInput
          variant="percent"
          aria-label="Slippage tolerance"
          aria-describedby={help}
          aria-invalid={!valid}
          value={value}
          onValueChange={setValue}
          precision={2}
        />
      </div>
      <p
        id={help}
        role={!valid ? "alert" : undefined}
        className={`mt-1.5 text-sm leading-[1.4] ${!valid ? "text-sh-danger-text" : warning ? "text-sh-warning" : "text-sh-muted"}`}
      >
        {!valid
          ? "Enter a value from 0.01% to 50%."
          : amount > 5
            ? "High slippage tolerance. The final price can be much worse than the quote."
            : amount < 1
              ? "Low slippage tolerance. The swap can fail if the price moves beyond your limit."
              : "Allowed range 0.01%–50%."}
      </p>
    </Popover>
  );
}
