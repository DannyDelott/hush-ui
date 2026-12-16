import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return (
    <StepList
      steps={[
        { label: "Decrease liquidity", status: "complete", detail: "1.25 ETH" },
        {
          label: "Collect tokens",
          status: failed ? "error" : "complete",
          detail: failed ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFailed(false)}
            >
              Retry collection
            </Button>
          ) : (
            "Tokens collected"
          ),
        },
        { label: "Close position", status: failed ? "upcoming" : "current" },
      ]}
    />
  );
}
