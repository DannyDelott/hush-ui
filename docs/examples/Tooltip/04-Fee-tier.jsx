import React from "react";
import { Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex items-center gap-2">
      ETH / USDCx
      <Tooltip
        label={
          <>
            <span className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 tabular-nums">
              <span>LP Fee</span>
              <span>0.04%</span>
              <span>Protocol Fee</span>
              <span>0.01%</span>
              <span className="text-sh-text">Effective Fee</span>
              <span>0.05%</span>
            </span>
            <span className="mt-3 block border-t border-sh-tint pt-2 text-sh-label">
              Both fees apply to the swap amount.
            </span>
          </>
        }
      >
        <button
          type="button"
          className="cursor-help rounded-full border border-sh-tint bg-sh-edge px-2 py-1 text-xs text-sh-action"
        >
          0.05%
        </button>
      </Tooltip>
    </div>
  );
}
