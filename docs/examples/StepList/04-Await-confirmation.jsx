import React, { useState } from "react";
import { Button, StepList } from "../../../src/index.tsx";

export default function Example() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <StepList
        steps={[
          {
            label: "Create pool",
            status: confirmed ? "complete" : "submitted",
            detail: confirmed ? "Confirmed" : "Awaiting confirmation",
          },
          {
            label: "Add liquidity",
            status: confirmed ? "current" : "upcoming",
          },
        ]}
      />
      <Button onClick={() => setConfirmed(!confirmed)}>
        {confirmed ? "Restart" : "Confirm transaction"}
      </Button>
    </div>
  );
}
