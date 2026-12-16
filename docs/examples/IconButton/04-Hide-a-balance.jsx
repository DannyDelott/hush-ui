import React, { useState } from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl font-semibold tabular-nums">
        {hidden ? "••••••" : "1.25 ETH"}
      </span>
      <IconButton
        variant="ghost"
        aria-label={hidden ? "Show balance" : "Hide balance"}
        onClick={() => setHidden(!hidden)}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        >
          <path d="M2 12Q12 -2 22 12Q12 26 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {hidden && <path d="M3 3l18 18" />}
        </svg>
      </IconButton>
    </div>
  );
}
