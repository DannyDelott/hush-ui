import React from "react";
import { Badge } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>Submitted</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="success">Confirmed</Badge>
      <Badge tone="error">Failed</Badge>
    </div>
  );
}
