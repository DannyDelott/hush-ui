import React, { useState } from "react";
import { Dropdown } from "../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="flex items-center gap-3">
      <output>Count: {count}</output>
      <Dropdown
        trigger="Actions"
        items={[
          { label: "Add one", onSelect: () => setCount(count + 1) },
          { label: "Double", onSelect: () => setCount(count * 2) },
          { label: "Reset", onSelect: () => setCount(0) },
        ]}
      />
    </div>
  );
}
