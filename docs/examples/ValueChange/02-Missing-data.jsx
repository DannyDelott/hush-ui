import React, { useState } from "react";
import { Button, Skeleton, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(null);
  return (
    <div className="grid justify-items-start gap-3">
      <p className="text-sm text-sh-muted">1 ETH =</p>
      <output className="flex min-h-10 items-center gap-2 text-[28px] font-medium tabular-nums">
        {price === null ? (
          <span role="status" aria-label="Loading price">
            <Skeleton className="block h-7 w-28 rounded-sm" />
          </span>
        ) : (
          <ValueChange value={price}>
            {price.toLocaleString("en-US")}
          </ValueChange>
        )}
        <span className="text-lg text-sh-label">USDCx</span>
      </output>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setPrice(null)}>
          Clear
        </Button>
        <Button onClick={() => setPrice(price === null ? 2500 : price + 1)}>
          Update
        </Button>
      </div>
    </div>
  );
}
