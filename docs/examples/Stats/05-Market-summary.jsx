import React from "react";
import { Stats } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Stats variant="summary" aria-label="Market summary">
      <Stats.Item label="TVL" value="$1.22M" />
      <Stats.Item label="24H Volume" value="$118.3K" />
      <Stats.Item label="7D Volume" value="$828.6K" />
      <Stats.Item label="7D Fees" value="$888.58" />
    </Stats>
  );
}
