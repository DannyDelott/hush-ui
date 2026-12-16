import React, { useState } from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [quantity, setQuantity] = useState(1);
  return (
    <div role="group" aria-label="Quantity" className="flex items-center gap-4">
      <IconButton
        variant="secondary"
        aria-label="Decrease quantity"
        disabled={quantity === 0}
        onClick={() => setQuantity(quantity - 1)}
      >
        <span aria-hidden="true" className="text-xl">
          −
        </span>
      </IconButton>
      <output className="min-w-8 text-center text-xl tabular-nums">
        {quantity}
      </output>
      <IconButton
        aria-label="Increase quantity"
        disabled={quantity === 10}
        onClick={() => setQuantity(quantity + 1)}
      >
        <span aria-hidden="true" className="text-xl">
          +
        </span>
      </IconButton>
    </div>
  );
}
