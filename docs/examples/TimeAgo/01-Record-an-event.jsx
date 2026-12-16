import React, { useState } from "react";
import { TimeAgo, Button } from "../../../src/index.tsx";

export default function Example() {
  const [updated, setUpdated] = useState(() => Date.now() - 5 * 60_000);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center gap-3 rounded-2xl border border-sh-edge p-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm text-sh-action">This browser</p>
        <p className="mt-1 text-xs text-sh-muted" aria-live="polite">
          Last refreshed <TimeAgo date={updated} />
        </p>
      </div>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setUpdated(Date.now())}
      >
        Refresh
      </Button>
    </div>
  );
}
