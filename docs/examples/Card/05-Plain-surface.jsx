import React from "react";
import { Card, DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-xs gap-1">
      <span className="text-sm text-[var(--sh-muted)]">Position Value</span>
      <DataText variant="amount">1,000 USD</DataText>
    </Card>
  );
}
