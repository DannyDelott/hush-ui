import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("0.000000000000000001");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Amount (ETH)
      <NumericInput precision={18} value={value} onValueChange={setValue} />
    </label>
  );
}
