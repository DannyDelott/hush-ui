import React, { useState } from "react";
import { Button, ValueChange } from "../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(25);
  return (
    <div className="flex items-center gap-4">
      <Button
        variant="secondary"
        aria-label="Decrease"
        onClick={() => setCount(count - 1)}
      >
        −
      </Button>
      <output className="min-w-12 text-center text-xl">
        <ValueChange value={count} />
      </output>
      <Button
        variant="secondary"
        aria-label="Increase"
        onClick={() => setCount(count + 1)}
      >
        +
      </Button>
    </div>
  );
}
