import React, { useEffect, useState } from "react";
import { Countdown, Button, Progress } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() + 15_000);
  const [remaining, setRemaining] = useState(15_000);
  useEffect(() => {
    const interval = setInterval(() => {
      const left = Math.max(0, until - Date.now());
      setRemaining(left);
      if (!left) clearInterval(interval);
    }, 250);
    return () => clearInterval(interval);
  }, [until]);

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="grid gap-1.5 text-sm text-sh-muted">
        <div className="flex justify-between">
          <span className="hidden has-[+time]:inline">Quote Refresh</span>
          <Countdown
            until={until}
            expired={
              <span role="status" className="mx-auto">
                Refreshing quote…
              </span>
            }
          />
        </div>
        {remaining > 0 && (
          <Progress
            variant="track"
            label="Time until refresh"
            value={remaining}
            max={15_000}
          />
        )}
      </div>
      <Button
        variant="secondary"
        onClick={() => {
          setRemaining(15_000);
          setUntil(Date.now() + 15_000);
        }}
      >
        Restart 15 seconds
      </Button>
    </div>
  );
}
