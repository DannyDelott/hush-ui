import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [deadline, setDeadline] = useState(() => new Date(Date.now() + 60_000));
  return (
    <div className="grid justify-items-center gap-3">
      <span>
        Time left: <Countdown until={deadline} expired="Session ended" />
      </span>
      <Button
        variant="secondary"
        onClick={() =>
          setDeadline(
            new Date(Math.max(Date.now(), deadline.getTime()) + 60_000),
          )
        }
      >
        Add a minute
      </Button>
    </div>
  );
}
