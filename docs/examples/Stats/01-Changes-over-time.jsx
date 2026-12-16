import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Price changes">
      <Stats.Item label="1h Change" value="−0.24%" tone="error" />
      <Stats.Item label="24h Change" value="+2.10%" tone="success" />
    </Stats>
  );
}
