import React, { useState } from "react";
import { Progress, Button } from "../../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>{count} of 5 tasks complete</output>
      <Progress label="Tasks" value={count} max={5} />
      <Button onClick={() => setCount(count === 5 ? 0 : count + 1)}>
        {count === 5 ? "Reset" : "Finish next task"}
      </Button>
    </div>
  );
}
