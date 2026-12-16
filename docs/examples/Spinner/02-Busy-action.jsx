import React from "react";
import { Spinner, Button } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Button className="min-h-12 w-full max-w-sm" aria-busy="true" disabled>
      <Spinner size="sm" label="In progress" />
      Retrying
    </Button>
  );
}
