import React, { useState } from "react";
import { Progress } from "../../src/index.tsx";
export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>Upload · {value}%</output>
      <Progress label="Upload" value={value} />
      <input
        type="range"
        aria-label="Upload percentage"
        value={value}
        onChange={(event) => setValue(event.target.valueAsNumber)}
      />
    </div>
  );
}
