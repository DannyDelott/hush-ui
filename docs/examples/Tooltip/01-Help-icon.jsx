import { Info } from "lucide-react";
import React from "react";
import { IconButton, Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-2">
      Network fee
      <Tooltip label={"The network charges this fee to process a transfer."}>
        <IconButton variant="info" aria-label={"About network fees"}>
          <Info size={11} aria-hidden="true" />
        </IconButton>
      </Tooltip>
    </div>
  );
}
