import React from "react";
import { FormattedNumber, Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats className="max-w-80">
      <Stats.Item
        label="Wallet Balance"
        info="Public and private"
        tone="success"
        value={<FormattedNumber value={867n} decimals={2} prefix="$" />}
      />
    </Stats>
  );
}
