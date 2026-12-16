import React, { useState } from "react";
import { Input, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("Personal");
  return (
    <Tabs
      label="Notes"
      value={value}
      onChange={setValue}
      items={["Personal", "Team"].map((label) => ({
        value: label,
        label,
        content: (
          <Input
            aria-label={label + " note"}
            placeholder={"Add a " + label.toLowerCase() + " note"}
          />
        ),
      }))}
    />
  );
}
