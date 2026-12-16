import React, { useState } from "react";
import { TimeAgo } from "../../../src/index.tsx";

export default function Example() {
  const [start] = useState(() => Date.now() + 3 * 60 * 60_000);
  return (
    <span>
      Session starts <TimeAgo date={start} />
    </span>
  );
}
