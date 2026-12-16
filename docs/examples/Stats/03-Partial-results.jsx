import React from "react";
import { FormattedNumber, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Transfer summary">
      <Stats.Item label="Completed" value="14" />
      <Stats.Item
        label="Pending"
        value={<FormattedNumber loading value={null} />}
      />
    </Stats>
  );
}
