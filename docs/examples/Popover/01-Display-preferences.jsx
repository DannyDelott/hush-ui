import React, { useState } from "react";
import { Checkbox, Popover } from "../../../src/index.tsx";
export default function Example() {
  const [full, setFull] = useState(false);
  return (
    <Popover trigger={full ? "1.234567 BTC" : "1.23 BTC"}>
      <Checkbox
        checked={full}
        onChange={(event) => setFull(event.target.checked)}
      >
        Show all decimals
      </Checkbox>
    </Popover>
  );
}
