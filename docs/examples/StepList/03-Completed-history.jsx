import React from "react";
import { StepList } from "../../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        {
          label: "Request received",
          status: "complete",
          detail: <time dateTime="09:10">09:10</time>,
        },
        {
          label: "Report ready",
          status: "complete",
          detail: <time dateTime="09:12">09:12</time>,
        },
      ]}
    />
  );
}
