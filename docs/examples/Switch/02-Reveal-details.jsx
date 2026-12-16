import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-2">
      <Switch
        checked={open}
        onChange={(event) => setOpen(event.target.checked)}
      >
        Show details
      </Switch>
      {open && <p>Image size: 1280 × 720</p>}
    </div>
  );
}
