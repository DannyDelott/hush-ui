import React, { useState } from "react";
import { Button, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState(null);
  return (
    <div className="grid justify-items-center gap-3">
      <output>
        Available: <ValueChange value={value} />
      </output>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="secondary" onClick={() => setValue(null)}>
          Clear
        </Button>
        <Button onClick={() => setValue((value ?? 0) + 1)}>Update</Button>
      </div>
    </div>
  );
}
