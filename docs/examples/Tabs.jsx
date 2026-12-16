import React, { useState } from "react";
import { Tabs } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("overview");
  return (
    <Tabs
      label="Account"
      value={value}
      onChange={setValue}
      items={[
        { value: "overview", label: "Overview", content: "3 active accounts" },
        {
          value: "activity",
          label: "Activity",
          content: "2 transfers this week",
        },
      ]}
    />
  );
}
