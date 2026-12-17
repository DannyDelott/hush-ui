import React, { useId, useState } from "react";
import { Settings } from "lucide-react";
import { Chip, NumericInput, Popover } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("1");
  const help = useId();
  const amount = Number(value);
  const valid = amount >= 0.01 && amount <= 50;
  const warning = amount > 5 || amount < 1;
  return (
    <Popover
      className="w-[300px] p-6"
      triggerClassName="relative size-11 min-h-11 rounded-full border-transparent min-[800px]:size-9 min-[800px]:min-h-9 bg-sh-text/[.02] p-0 text-sh-muted after:absolute after:-inset-1 hover:bg-sh-text/[.04] hover:text-sh-action"
      trigger={
        <>
          <Settings size={15} aria-hidden="true" />
          <span className="sr-only">Slippage</span>
        </>
      }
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
            className="min-h-11 min-w-0"
            pressed={amount === percent}
            onPressedChange={() => setValue(String(percent))}
          >
            {percent.toFixed(2)}%
          </Chip>
        ))}
      </div>
      <label className="mt-2 flex min-h-12 items-center gap-2 rounded-[5px] border border-sh-text/10 bg-sh-text/[.04] px-3.5 text-sm leading-normal text-sh-label focus-within:border-sh-action has-aria-invalid:border-sh-error">
        <NumericInput
          aria-label="Slippage tolerance"
          aria-describedby={help}
          aria-invalid={!valid}
          value={value}
          onValueChange={setValue}
          precision={2}
          className="min-h-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-[family-name:var(--sh-mono,var(--sh-default-mono))] text-base leading-normal text-sh-strong outline-none focus:shadow-none"
        />
        <span aria-hidden="true">%</span>
      </label>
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
