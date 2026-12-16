import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  const Visibility = hidden ? EyeOff : Eye;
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
        <Visibility aria-hidden="true" size={16} />
      </IconButton>
    </div>
  );
}
