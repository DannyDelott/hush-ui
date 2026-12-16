import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("3");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Withdrawal percentage
      <NumericInput precision={0} value={value} onValueChange={setValue} />
    </label>
  );
}
