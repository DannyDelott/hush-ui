import React from "react";
import { Skeleton, Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid min-w-40 gap-[calc(.125*var(--sh-unit))] bg-sh-panel px-[var(--sh-unit)] py-[calc(.75*var(--sh-unit))] sm:px-[calc(1.25*var(--sh-unit))] sm:py-[var(--sh-unit)]">
      <Text
        variant="caption"
        muted
        className="flex min-h-[var(--sh-unit)] items-center"
      >
        Wallet Balance
      </Text>
      <div role="status" aria-label="Loading balance">
        <Skeleton className="my-[calc(.25*var(--sh-unit))] h-[calc(.75*var(--sh-unit))] w-[calc(5*var(--sh-unit))] rounded-[calc(.25*var(--sh-unit))]" />
      </div>
    </div>
  );
}
