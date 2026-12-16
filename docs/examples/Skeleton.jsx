import React from "react";
import { Skeleton, Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid min-w-40 gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4">
      <Text variant="caption" muted>
        Wallet Balance
      </Text>
      <div role="status" aria-label="Loading balance">
        <Skeleton className="my-1 h-3 w-20 rounded" />
      </div>
    </div>
  );
}
