import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("4.125");
  const invalid = amount !== "" && !/^\d+(\.\d{0,2})?$/.test(amount);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Price"
        asset="USD"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        aria-invalid={invalid}
        hint={
          <span
            role="status"
            className={invalid ? "text-[var(--sh-error)]" : ""}
          >
            {invalid
              ? "Enter a number with up to two decimal places."
              : "Price per unit"}
          </span>
        }
      />
    </div>
  );
}
