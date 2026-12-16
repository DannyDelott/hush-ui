import React, { useState } from "react";
import { Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("open");
  return (
    <Tabs
      label="Requests"
      value={value}
      onChange={setValue}
      items={[
        { value: "open", label: "Open", content: "4 requests" },
        { value: "draft", label: "Drafts", disabled: true, content: null },
        { value: "closed", label: "Closed", content: "12 requests" },
      ]}
    />
  );
}
