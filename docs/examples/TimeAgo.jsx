import React, { useState } from "react";
import { TimeAgo, Stats } from "../../src/index.tsx";

export default function Example() {
  const [trade] = useState(() => Date.now() - 60_000);
  return (
    <Stats variant="compact" className="max-w-44">
      <Stats.Item
        label="Last Trade"
        value={<TimeAgo date={trade} format="narrow" />}
      />
    </Stats>
  );
}
