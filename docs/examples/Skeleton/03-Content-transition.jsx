import React, { useState } from "react";
import { Button, Skeleton } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid w-full max-w-64 gap-5">
      <div role="status" className="grid h-20 content-center gap-2">
        {ready ? (
          <>
            <div className="text-sm text-[var(--sh-muted)]">Available</div>
            <strong className="text-2xl">1,250 USDC</strong>
          </>
        ) : (
          <>
            <span className="sr-only">Loading balance</span>
            <Skeleton className="h-5! w-20" />
            <Skeleton className="h-8! w-40" />
          </>
        )}
      </div>
      <Button variant="secondary" onClick={() => setReady(!ready)}>
        {ready ? "Show placeholder" : "Show balance"}
      </Button>
    </div>
  );
}
