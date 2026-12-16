import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [metric, setMetric] = useState("price");
  return (
    <div className="grid min-w-0 justify-items-center gap-3">
      <div className="max-w-full overflow-x-auto p-1">
        <div className="w-max">
          <RadioGroup
            label="Pool chart"
            value={metric}
            onChange={setMetric}
            options={[
              { value: "price", label: "Price" },
              { value: "volume", label: "Volume" },
              { value: "liquidity", label: "Liquidity" },
              { value: "depth", label: "Depth", disabled: true },
            ]}
          />
        </div>
      </div>
      <small className="text-sh-muted">No depth data for this market.</small>
    </div>
  );
}
