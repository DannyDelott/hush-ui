import React, { useState } from "react";
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Dropdown
      trigger={pinned ? "Pinned" : "Unpinned"}
      items={[
        { label: "Pin", disabled: pinned, onSelect: () => setPinned(true) },
        { label: "Unpin", disabled: !pinned, onSelect: () => setPinned(false) },
        { label: "Toggle pin", onSelect: () => setPinned(!pinned) },
      ]}
    />
  );
}
