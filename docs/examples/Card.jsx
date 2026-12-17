import React from "react";
import { Card, DataText } from "../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Balance</Card.Title>
        <span className="text-sh-success text-xs">Available</span>
        <Card.Description>Personal account</Card.Description>
      </Card.Header>
      <Card.Body>
        <DataText variant="amount">1.25 ETH</DataText>
      </Card.Body>
      <Card.Footer>Updated at 10:25 UTC</Card.Footer>
    </Card>
  );
}
