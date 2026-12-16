import React, { useState } from "react";
import { TimeAgo } from "../../src/index.tsx";

export default function Example() {
  const [trade] = useState(() => Date.now() - 60_000);
  return (
    <dl className="grid gap-1">
      <dt className="text-xs text-sh-muted">Last Trade</dt>
      <dd className="text-sm tabular-nums">
        <TimeAgo date={trade} />
      </dd>
    </dl>
  );
}
