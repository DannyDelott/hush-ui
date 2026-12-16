import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [note, setNote] = useState("Monthly transfer");
  const counter = useId();
  const limit = 40;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        Note
        <Input
          value={note}
          maxLength={limit}
          aria-describedby={counter}
          onChange={(event) => setNote(event.target.value)}
        />
      </label>
      <span
        id={counter}
        className="text-right text-xs tabular-nums text-[var(--sh-muted)]"
      >
        {note.length} / {limit}
      </span>
    </div>
  );
}
