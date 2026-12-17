import React from "react";
import { Spinner, Button } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex w-full max-w-sm">
      <Button size="xl" fullWidth aria-busy="true" disabled>
        <Spinner size="sm" label="In progress" />
        Retrying
      </Button>
    </div>
  );
}
