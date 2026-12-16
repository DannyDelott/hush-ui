import React, { useState } from "react";
import { Button, Stats, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [done, setDone] = useState(3);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Stats>
        <Stats.Item label="Open" value={<ValueChange value={10 - done} />} />
        <Stats.Item label="Complete" value={<ValueChange value={done} />} />
      </Stats>
      <Button onClick={() => setDone(done === 10 ? 0 : done + 1)}>
        {done === 10 ? "Start again" : "Complete one"}
      </Button>
    </div>
  );
}
