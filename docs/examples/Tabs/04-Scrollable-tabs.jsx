import React, { useState } from "react";
import { Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("January");
  const months = ["January", "February", "March", "April", "May", "June"];
  return (
    <div className="w-full max-w-xs">
      <Tabs
        label="Monthly reports"
        value={value}
        onChange={setValue}
        items={months.map((month) => ({
          value: month,
          label: month,
          content: month + " report",
        }))}
      />
    </div>
  );
}
