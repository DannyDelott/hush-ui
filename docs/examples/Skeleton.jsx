import React from "react";
import { Skeleton } from "../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading balance"
      className="grid w-full max-w-70 gap-3"
    >
      <Skeleton className="h-3.5 w-[38%]" />
      <Skeleton className="h-7 w-[72%]" />
      <Skeleton className="h-3.5" />
    </div>
  );
}
