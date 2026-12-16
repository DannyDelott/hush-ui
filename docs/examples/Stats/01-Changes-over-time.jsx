import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Price changes">
      <Stats.Item label="Last hour" value="−0.24%" tone="error" />
      <Stats.Item label="Last day" value="+2.10%" tone="success" />
    </Stats>
  );
}
