import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { IconButton, ValueChange } from "../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(25);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-sm text-sh-muted">1 SOL =</p>
        <div className="mt-1 flex min-h-10 items-baseline gap-2 tabular-nums">
          <output className="text-[28px] font-medium">
            <ValueChange value={price} />
          </output>
          <span className="text-lg text-sh-label">USDCx</span>
        </div>
      </div>
      <div className="flex gap-2">
        <IconButton
          aria-label="Decrease"
          variant="secondary"
          disabled={price === 1}
          onClick={() => setPrice(price - 1)}
        >
          <Minus size={16} />
        </IconButton>
        <IconButton
          aria-label="Increase"
          variant="secondary"
          onClick={() => setPrice(price + 1)}
        >
          <Plus size={16} />
        </IconButton>
      </div>
    </div>
  );
}
