import React, { useState } from "react";
import { RadioGroup } from "../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("1W");
  return (
    <RadioGroup
      label="Time range"
      value={range}
      onChange={setRange}
      options={["1D", "1W", "1M", "1Y"].map((value) => ({
        value,
        label: value,
      }))}
    />
  );
}
