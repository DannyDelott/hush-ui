import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("120");
  const invalid = Number(value) > 100;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label>
        Discount (%)
        <NumericInput
          precision={1}
          value={value}
          onValueChange={setValue}
          aria-invalid={invalid}
          aria-describedby={invalid ? "discount-error" : undefined}
        />
      </label>
      {invalid && (
        <span id="discount-error" role="alert">
          Use 100 or less.
        </span>
      )}
    </div>
  );
}
