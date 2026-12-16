import React from "react";
import { Skeleton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading activity"
      className="w-full max-w-sm divide-y divide-[var(--sh-edge)]"
    >
      {[1, 2, 3].map((row) => (
        <div key={row} className="flex items-center gap-3 py-3">
          <Skeleton className="size-10! shrink-0 rounded-full!" />
          <div className="grid flex-1 gap-2">
            <Skeleton className="w-3/4" />
            <Skeleton className="h-2! w-1/2" />
          </div>
          <Skeleton className="w-1/4" />
        </div>
      ))}
    </div>
  );
}
