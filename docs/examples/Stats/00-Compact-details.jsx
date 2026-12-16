import React from "react";
import { Card, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-lg">
      <Card.Header>
        <Card.Title>Pool Details</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stats variant="compact" aria-label="Market details">
          <Stats.Item
            label="TWAP"
            value="53.6833"
            description="USDCx per SOL"
          />
          <Stats.Item label="Last Trade" value="1m ago" />
        </Stats>
      </Card.Body>
    </Card>
  );
}
