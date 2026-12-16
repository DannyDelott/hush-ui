import React from "react";
import { Card, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Body>
        <Card.Description>Total</Card.Description>
        <strong className="text-2xl">25.04 USDC</strong>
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
