import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() + 15_000);
  return (
    <div className="grid justify-items-center gap-3">
      <Countdown until={until} expired="Time is up" />
      <Button onClick={() => setUntil(Date.now() + 15_000)}>
        Restart 15 seconds
      </Button>
    </div>
  );
}
