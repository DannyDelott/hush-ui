import React, { useState } from "react";
import { TimeAgo } from "../../src/index.tsx";

export default function Example() {
  const [updated] = useState(() => Date.now() - 5 * 60_000);
  return (
    <span>
      Updated <TimeAgo date={updated} />
    </span>
  );
}
