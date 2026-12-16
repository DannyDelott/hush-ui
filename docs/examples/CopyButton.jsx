import React from "react";
import { CopyButton } from "../../src/index.tsx";

export default function Example() {
  const code = "TEAM-482";
  return (
    <div className="flex items-center gap-1">
      <code>{code}</code>
      <CopyButton value={code} label="Copy invitation code" />
    </div>
  );
}
