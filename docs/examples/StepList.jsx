import React from "react";
import { StepList } from "../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        { label: "Decrease liquidity", status: "complete" },
        { label: "Collect tokens", status: "current" },
        { label: "Close position", status: "upcoming" },
      ]}
    />
  );
}
