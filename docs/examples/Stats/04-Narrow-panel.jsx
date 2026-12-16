import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats className="max-w-64" aria-label="Network activity">
      <Stats.Item label="Total Swaps" value="1,024" />
      <Stats.Item label="Last Trade" value="1m ago" />
    </Stats>
  );
}
