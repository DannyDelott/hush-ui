import React from "react";
import { Card, Disclosure, DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Body>
        <Card.Description>Total</Card.Description>
        <DataText variant="amount">25.04 USDC</DataText>
      </Card.Body>
      <Card.Body>
        <Disclosure summary="Fee details">
          <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
            <dt>Amount</dt>
            <dd>25.00 USDC</dd>
            <dt>Network fee</dt>
            <dd>0.04 USDC</dd>
          </dl>
        </Disclosure>
      </Card.Body>
    </Card>
  );
}
