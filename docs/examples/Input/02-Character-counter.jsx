import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("market-maker-bot");
  const counter = useId();
  const limit = 64;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        API key name
        <Input
          value={name}
          placeholder="Key name (e.g. market-maker-bot)"
          maxLength={limit}
          aria-describedby={counter}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <span
        id={counter}
        className="text-right text-xs tabular-nums text-sh-muted"
      >
        {name.length} / {limit}
      </span>
    </div>
  );
}
