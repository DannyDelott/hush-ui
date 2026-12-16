import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-xs gap-1">
      <span className="text-sm text-[var(--sh-muted)]">Position Value</span>
      <strong className="text-2xl font-medium">1,000 USD</strong>
    </Card>
  );
}
