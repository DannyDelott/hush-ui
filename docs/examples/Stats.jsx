import React from "react";
import { Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Account summary">
      <Stats.Item
        label="Wallet Balance"
        value="$8.67"
        tone="success"
        info="Public and private"
      />
      <Stats.Item
        label="Position Value"
        value="$0.165426"
        info="The value of your liquidity positions at current pool prices."
      />
      <Stats.Item
        label="Position Funds"
        value="$0.00027002"
        info="Funds you can collect from your positions."
      />
      <Stats.Item label="Active Positions" value="1" />
    </Stats>
  );
}
