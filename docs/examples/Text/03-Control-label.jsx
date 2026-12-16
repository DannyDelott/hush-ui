import React, { useState } from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
      />
      <Text variant="control">Include archived items</Text>
    </label>
  );
}
