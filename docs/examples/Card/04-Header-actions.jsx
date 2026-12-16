import React, { useState } from "react";
import { Button, Card } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title level={3}>Savings</Card.Title>
        <Card.Actions>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setHidden(!hidden)}
          >
            {hidden ? "Show balance" : "Hide balance"}
          </Button>
        </Card.Actions>
      </Card.Header>
      <Card.Body className="text-2xl tabular-nums">
        <output>{hidden ? "Hidden" : "825.00 USD"}</output>
      </Card.Body>
    </Card>
  );
}
