import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Price
      <NumericInput precision={2} value={value} onValueChange={setValue} />
    </label>
  );
}
