import React from "react";
import { Badge, Card } from "../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Balance</Card.Title>
        <Badge tone="success">Available</Badge>
        <Card.Description>Personal account</Card.Description>
      </Card.Header>
      <Card.Body className="text-2xl tabular-nums">1.25 ETH</Card.Body>
      <Card.Footer>Updated at 10:25 UTC</Card.Footer>
    </Card>
  );
}
