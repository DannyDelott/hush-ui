import React from "react";
import { FormattedNumber, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Asset balances">
      <Stats.Item
        label="BTC"
        value={<FormattedNumber value={12345n} decimals={8} />}
      />
      <Stats.Item
        label="USDC"
        value={<FormattedNumber value={0n} decimals={6} />}
      />
    </Stats>
  );
}
