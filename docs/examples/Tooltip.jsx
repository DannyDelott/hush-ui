import React from "react";
import { Button, Tooltip } from "../../src/index.tsx";
export default function Example() {
  return (
    <Tooltip label="The total before fees.">
      <Button variant="secondary">Gross amount</Button>
    </Tooltip>
  );
}
