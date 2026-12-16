import React, { useState } from "react";
import { StatusDot, Button } from "../../../src/index.tsx";

export default function Example() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div className="flex items-start justify-between gap-4 border-b border-sh-edge pb-4">
        <div>
          <p className="mb-1 text-xs text-sh-muted">Transaction</p>
          <p className="text-sm text-sh-strong">Transfer</p>
        </div>
        <output className={confirmed ? "[&>span]:text-sh-success" : ""}>
          <StatusDot
            tone={confirmed ? "success" : "warning"}
            label={confirmed ? "Confirmed" : "Pending"}
          />
        </output>
      </div>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setConfirmed(!confirmed)}
      >
        {confirmed ? "Show pending state" : "Show confirmation"}
      </Button>
    </div>
  );
}
