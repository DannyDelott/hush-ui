import React, { useState } from "react";
import { Layers3 } from "lucide-react";
import { Badge, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(3);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <div
        role="status"
        className="flex min-h-12 items-center gap-3 text-[15px]"
      >
        <Layers3 size={18} aria-hidden="true" />
        Pending Claims
        {count > 0 && (
          <Badge className="ml-auto min-h-5! min-w-5 rounded-sm! bg-sh-primary! px-1! font-mono! text-sh-on-primary!">
            {count}
          </Badge>
        )}
      </div>
      <Button variant="secondary" disabled={!count} onClick={() => setCount(0)}>
        Mark all as read
      </Button>
    </div>
  );
}
