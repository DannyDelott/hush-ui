import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() - 1000);
  return (
    <Countdown
      until={until}
      expired={
        <Button onClick={() => setUntil(Date.now() + 10_000)}>
          Request a new code
        </Button>
      }
    />
  );
}
