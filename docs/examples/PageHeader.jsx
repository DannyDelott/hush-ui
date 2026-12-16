import React from "react";
import { PageHeader } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full">
      <PageHeader
        title="Configure a liquidity position."
        description="Select a market, set the price range, and confirm the position in your wallet."
      />
    </div>
  );
}
