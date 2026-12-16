import React, { useState } from "react";
import { Popover } from "../../../src/index.tsx";
export default function Example() {
  const [full, setFull] = useState(false);
  return (
    <Popover trigger={full ? "1.234567 BTC" : "1.23 BTC"}>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={full}
          onChange={(event) => setFull(event.target.checked)}
        />
        Show all decimals
      </label>
    </Popover>
  );
}
