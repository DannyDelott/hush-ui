import React, { useState } from "react";
import { Countdown, Spinner } from "../../src/index.tsx";

export default function Example() {
  const [deadline] = useState(() => Date.now() + 60_000);
  return (
    <span className="flex min-w-[calc(9*var(--sh-unit))] items-center justify-end gap-2 text-[calc(.875*var(--sh-unit))] leading-normal text-sh-action">
      <span className="hidden has-[+time]:inline">Retrying in</span>
      <Countdown
        until={deadline}
        format="seconds"
        expired={<Spinner label="Retrying" />}
      />
    </span>
  );
}
