import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(true);
  return (
    <div className="grid w-full max-w-96 gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3>Transfers</h3>
        <Chip className="h-11" pressed={open} onPressedChange={setOpen}>
          Pending only
        </Chip>
      </div>
      <ul className="divide-y divide-sh-tint text-sm">
        <li className="flex justify-between py-3">
          25 USDC <span className="text-sh-muted">Pending</span>
        </li>
        {!open && (
          <li className="flex justify-between py-3">
            0.25 ETH <span className="text-sh-muted">Complete</span>
          </li>
        )}
      </ul>
    </div>
  );
}
