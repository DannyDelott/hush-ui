import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
const labels = ["Create pool", "Add liquidity"];
export default function Example() {
  const [current, setCurrent] = useState(0);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <StepList
        steps={labels.map((label, index) => ({
          label,
          status:
            index < current
              ? "complete"
              : index === current
                ? "current"
                : "upcoming",
        }))}
      />
      <Button
        onClick={() => setCurrent(current === labels.length ? 0 : current + 1)}
      >
        {current === labels.length ? "Restart" : labels[current]}
      </Button>
    </div>
  );
}
