import React from "react";
import { Button, Tooltip, formatUnits } from "../../../src/index.tsx";
export default function Example() {
  const exact = formatUnits(123456789n, 8);
  return (
    <Tooltip label={exact + " BTC"}>
      <Button variant="help">≈ 1.23 BTC</Button>
    </Tooltip>
  );
}
