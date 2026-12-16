import React from "react";
import { StepList } from "../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        { label: "Choose a file", status: "complete" },
        { label: "Review details", status: "current" },
        { label: "Publish", status: "upcoming" },
      ]}
    />
  );
}
