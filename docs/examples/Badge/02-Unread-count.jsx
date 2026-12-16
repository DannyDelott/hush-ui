import React, { useState } from "react";
import { Badge, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(3);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div role="status" className="flex items-center gap-2">
        Unread
        <Badge className="rounded-full! tabular-nums">{count}</Badge>
      </div>
      <Button variant="secondary" disabled={!count} onClick={() => setCount(0)}>
        Mark all as read
      </Button>
    </div>
  );
}
