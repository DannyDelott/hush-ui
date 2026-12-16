import React from "react";
import { Skeleton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="flex w-full max-w-64 items-center gap-4"
    >
      <Skeleton className="size-14! shrink-0 rounded-full!" />
      <div className="grid flex-1 gap-3">
        <Skeleton className="w-2/3" />
        <Skeleton className="h-3!" />
      </div>
    </div>
  );
}
