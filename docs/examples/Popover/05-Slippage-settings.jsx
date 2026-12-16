import React, { useState } from "react";
import { Settings } from "lucide-react";
import { Chip, NumericInput, Popover } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("1");
  return (
    <Popover
      trigger={
        <>
          <Settings size={15} aria-hidden="true" />
          <span className="sr-only">Slippage</span>
        </>
      }
    >
      <div className="grid gap-3 text-sm">
        <div className="flex items-center justify-between text-sh-label">
          Maximum Slippage
          <output>
            {value && value !== "." ? Number(value).toFixed(2) + "%" : "—"}
          </output>
        </div>
        <p className="text-xs text-sh-muted">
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
              className="min-h-11 min-w-0 justify-center px-1"
              pressed={Number(value) === percent}
              onPressedChange={() => setValue(String(percent))}
            >
              {percent.toFixed(2)}%
            </Chip>
          ))}
        </div>
        <label className="flex min-h-12 items-center gap-2 rounded-md border border-sh-tint bg-sh-edge px-3 focus-within:border-sh-ring">
          <NumericInput
            aria-label="Slippage tolerance"
            value={value}
            onValueChange={setValue}
            precision={2}
            className="min-h-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-mono"
          />
          <span aria-hidden="true">%</span>
        </label>
      </div>
    </Popover>
  );
}
