import React, { useState } from "react";
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [size, setSize] = useState("text-base");
  return (
    <div className="flex items-center gap-4">
      <span className={size}>Balance</span>
      <Dropdown
        trigger={
          <>
            <span className="sr-only">Text size</span>
            <span aria-hidden="true">•••</span>
          </>
        }
        items={[
          { label: "Small", onSelect: () => setSize("text-sm") },
          { label: "Default", onSelect: () => setSize("text-base") },
          { label: "Large", onSelect: () => setSize("text-xl") },
        ]}
      />
    </div>
  );
}
