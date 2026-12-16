import React, { useState } from "react";
import { Button, Card, Stats } from "../../../src/index.tsx";

const windows = {
  "5m": { price: "53.7211", swaps: "3" },
  "30m": { price: "53.6833", swaps: "18" },
  "1h": { price: "53.6042", swaps: "37" },
  "24h": { price: "52.9815", swaps: "894" },
};

export default function Example() {
  const [period, setPeriod] = useState("30m");
  const { price, swaps } = windows[period];
  return (
    <Card className="w-full">
      <Card.Header>
        <Card.Title level={3}>Pool Details</Card.Title>
        <Card.Actions role="group" aria-label="Pool details window">
          {Object.keys(windows).map((label) => (
            <Button
              key={label}
              size="sm"
              className="px-3"
              variant={period === label ? "secondary" : "ghost"}
              aria-pressed={period === label}
              onClick={() => setPeriod(label)}
            >
              {label}
            </Button>
          ))}
        </Card.Actions>
      </Card.Header>
      <Card.Body>
        <Stats variant="compact" aria-label="Pool details">
          <Stats.Item label="TWAP" value={price} description="USDCx per SOL" />
          <Stats.Item label="Last Trade" value="1m ago" />
          <Stats.Item label="Total Swaps" value={swaps} />
          <Stats.Item
            label="LP Fees"
            value="0.24 SOL"
            description="12.54 USDCx"
          />
          <Stats.Item
            label="Protocol Fees"
            value="0.04 SOL"
            description="2.09 USDCx"
          />
        </Stats>
      </Card.Body>
    </Card>
  );
}
