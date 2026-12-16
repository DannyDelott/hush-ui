import { Info } from "lucide-react";
import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-2">
      Network fee
      <Tooltip label={"The network charges this fee to process a transfer."}>
        <button
          type="button"
          className="sh-info"
          aria-label={"About network fees"}
        >
          <Info size={11} aria-hidden="true" />
        </button>
      </Tooltip>
    </div>
  );
}
