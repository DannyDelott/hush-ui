import React from "react";
import { Chip, Tooltip } from "../../../src/index.tsx";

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
        <Chip variant="compact" aria-label="0.05% Pool fee breakdown">
          0.05%
        </Chip>
      </Tooltip>
    </div>
  );
}
