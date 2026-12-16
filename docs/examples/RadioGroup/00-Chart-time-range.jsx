import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("1M");
  const intervals = ["1H", "1D", "1W", "1M", "1Y", "All"];
  return (
    <div className="max-w-full overflow-x-auto p-2">
      <div className="w-max">
        <RadioGroup
          label="Chart time range"
          options={intervals.map((value) => ({ value, label: value }))}
          value={range}
          onChange={setRange}
        />
      </div>
    </div>
  );
}
