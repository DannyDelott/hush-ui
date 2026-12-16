import React, { useState } from "react";
import { Field, Button } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const balance = "125";
  return (
    <div className="w-full max-w-80">
      <Field
        label="Amount"
        inputMode="decimal"
        placeholder="0"
        hint={balance + " USDC available"}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        trailing={
          <Button variant="ghost" size="sm" onClick={() => setAmount(balance)}>
            Max
          </Button>
        }
      />
    </div>
  );
}
