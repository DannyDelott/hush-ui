import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="Not found"
      title="This view does not exist."
      description="Return to the component catalog to find another example."
      action={
        <a
          className="sh-button min-h-12"
          data-variant="primary"
          data-size="lg"
          href="#components"
        >
          View components
        </a>
      }
    />
  );
}
