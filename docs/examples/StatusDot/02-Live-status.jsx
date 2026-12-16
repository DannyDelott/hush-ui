import React, { useState } from "react";
import { StatusDot, Button } from "../../../src/index.tsx";
export default function Example() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex items-center gap-4">
      <output>
        <StatusDot
          tone={paused ? "warning" : "success"}
          label={paused ? "Paused" : "Active"}
        />
      </output>
      <Button variant="secondary" onClick={() => setPaused(!paused)}>
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}
