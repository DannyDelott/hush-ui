import React from "react";
import { StepList } from "../../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        {
          label: "Collect tokens",
          status: "complete",
          detail: <time dateTime="09:10">09:10</time>,
        },
        {
          label: "Close position",
          status: "complete",
          detail: <time dateTime="09:12">09:12</time>,
        },
      ]}
    />
  );
}
