import React, { useState } from "react";
import { Card, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("history");
  return (
    <Card className="w-full overflow-hidden p-0">
      <Tabs
        variant="underline"
        label="Trading activity"
        value={value}
        onChange={setValue}
        items={[
          {
            value: "history",
            label: "Trade History",
            content: <div className="px-3 py-4">12 trades today</div>,
          },
          {
            value: "mine",
            label: "Your Trades",
            content: <div className="px-3 py-4">2 trades today</div>,
          },
        ]}
      />
    </Card>
  );
}
