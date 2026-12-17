import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <div className="w-full max-w-96">
      <NumericInput
        variant="price"
        leading="1 SOL ="
        trailing="USDC"
        aria-label="Price"
        precision={2}
        value={value}
        onValueChange={setValue}
        placeholder="1.0"
      />
    </div>
  );
}
