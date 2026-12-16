import React from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const items = ["Project plan", "Team notes", "Weekly report"];
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <strong>Documents</strong>
        <CopyButton label="Copy all titles" value={items.join("\n")} />
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
