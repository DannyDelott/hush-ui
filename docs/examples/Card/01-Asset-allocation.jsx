import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title level={3}>Allocation</Card.Title>
      </Card.Header>
      <Card.Body>
        <div
          aria-hidden="true"
          className="flex h-3 gap-1 overflow-hidden rounded-full"
        >
          <span className="w-3/5 bg-indigo-400" />
          <span className="w-2/5 bg-teal-400" />
        </div>
        <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums">
          <dt>
            <span className="mr-2 inline-block size-2 rounded-full bg-indigo-400" />
            ETH
          </dt>
          <dd>60%</dd>
          <dt>
            <span className="mr-2 inline-block size-2 rounded-full bg-teal-400" />
            USDC
          </dt>
          <dd>40%</dd>
        </dl>
      </Card.Body>
    </Card>
  );
}
