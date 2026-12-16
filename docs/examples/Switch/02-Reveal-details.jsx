import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-2 text-sm">
      <Switch
        checked={open}
        onChange={(event) => setOpen(event.target.checked)}
      >
        Swap Details
      </Switch>
      {open && (
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sh-muted tabular-nums [&>dd]:text-right [&>dd]:text-sh-action">
          <dt>Price Impact</dt>
          <dd>0.01%</dd>
          <dt>Swap Fee</dt>
          <dd>0.05%</dd>
        </dl>
      )}
    </div>
  );
}
