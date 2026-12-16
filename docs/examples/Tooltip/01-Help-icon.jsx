import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-2">
      Network fee
      <Tooltip variant="info" label="About network fees">
        The network charges this fee to process a transfer.
      </Tooltip>
    </div>
  );
}
