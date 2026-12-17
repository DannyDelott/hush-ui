import React from "react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="Not found"
      title="This view does not exist."
      description="Return to the component catalog to find another example."
      action={
        <Button.Link size="xl" href="#components">
          View components
        </Button.Link>
      }
    />
  );
}
