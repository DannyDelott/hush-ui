import React, { useState } from "react";
import { Card, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("positions");
  return (
    <Tabs
      variant="plain"
      label="Portfolio"
      value={value}
      onChange={setValue}
      items={[
        {
          value: "positions",
          label: "Liquidity Positions",
          content: <Card>3 open positions</Card>,
        },
        {
          value: "history",
          label: "Swap History",
          content: <Card>8 completed swaps</Card>,
        },
        {
          value: "claims",
          label: "Pending Claims",
          content: <Card>No pending claims</Card>,
        },
      ]}
    />
  );
}
