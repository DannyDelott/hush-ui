import React from "react";
import { Skeleton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading asset details"
      className="grid w-full max-w-64 gap-3"
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 w-16 rounded-sm" />
      </div>
      <div className="grid gap-1">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  );
}
