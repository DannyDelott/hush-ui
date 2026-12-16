import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats className="max-w-64" aria-label="Network activity">
      <Stats.Item label="Blocks" value="1,024" />
      <Stats.Item label="Transactions" value="35,800" />
    </Stats>
  );
}
