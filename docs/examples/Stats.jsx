import React from "react";
import { Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Account summary">
      <Stats.Item
        label="Balance"
        value="$8.67"
        tone="success"
        info="The total across all accounts."
      />
      <Stats.Item
        label="Invested"
        value="$0.165426"
        info="The current value of your investments."
      />
      <Stats.Item
        label="Rewards"
        value="$0.00027002"
        info="Rewards available to collect."
      />
      <Stats.Item label="Accounts" value="1" />
    </Stats>
  );
}
