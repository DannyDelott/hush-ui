import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [share, setShare] = useState(25);
  return (
    <fieldset className="w-full max-w-96">
      <legend className="mb-2 text-sm text-sh-muted">
        Withdrawal percentage
      </legend>
      <div className="flex gap-[calc(var(--sh-unit)*0.375)]">
        {[25, 50, 75, 100].map((value) => (
          <Chip
            key={value}
            className="h-[calc(var(--sh-unit)*2.75)] flex-1"
            pressed={value === share}
            onPressedChange={() => setShare(value)}
          >
            {value}%
          </Chip>
        ))}
      </div>
    </fieldset>
  );
}
