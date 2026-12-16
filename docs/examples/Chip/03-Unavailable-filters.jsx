import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [pressed, setPressed] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Chip pressed={pressed} onPressedChange={setPressed}>
        Online (5)
      </Chip>
      <Chip disabled pressed={false} onPressedChange={() => {}}>
        Away (0)
      </Chip>
    </div>
  );
}
