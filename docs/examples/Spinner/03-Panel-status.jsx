import React from "react";
import { Spinner, Card } from "../../../src/index.tsx";
export default function Example() {
  const message = "Requesting proofs from the network…";
  return (
    <Card className="w-full max-w-sm overflow-hidden p-0">
      <h3 className="border-b border-sh-tint px-4 py-3 text-xs text-sh-muted">
        Results
      </h3>
      <div className="flex items-center gap-2 p-4 text-base text-sh-label">
        <span className="flex text-sh-strong">
          <Spinner size="sm" label={message} />
        </span>
        <span aria-hidden="true">{message}</span>
      </div>
    </Card>
  );
}
