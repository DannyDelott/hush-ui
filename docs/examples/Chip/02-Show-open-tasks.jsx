import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(true);
  return (
    <div className="grid gap-3">
      <Chip pressed={open} onPressedChange={setOpen}>
        Open only
      </Chip>
      <ul>
        <li>Review draft</li>
        {!open && (
          <li>
            <s>Collect notes</s>
          </li>
        )}
      </ul>
    </div>
  );
}
