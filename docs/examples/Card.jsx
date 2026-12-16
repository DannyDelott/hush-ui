import React from "react";
import { Card, Badge } from "../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-80">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>Balance</span>
        <Badge tone="success">Available</Badge>
      </div>
      <div className="mt-4 text-[26px]">1.25 ETH</div>
    </Card>
  );
}
