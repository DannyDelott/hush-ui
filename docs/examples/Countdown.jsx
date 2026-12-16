import React, { useState } from "react";
import { Countdown, Spinner } from "../../src/index.tsx";

export default function Example() {
  const [deadline] = useState(() => Date.now() + 60_000);
  return (
    <span className="flex min-w-36 items-center justify-end gap-2 text-sh-muted">
      <span className="hidden has-[+time]:inline">Retrying in</span>
      <Countdown until={deadline} expired={<Spinner label="Retrying" />} />
    </span>
  );
}
