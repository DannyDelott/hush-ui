import React, { useState } from "react";
import { Checkbox, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [view, setView] = useState("chart");
  return (
    <div className="grid justify-items-center gap-3">
      <Checkbox
        checked={locked}
        onChange={(event) => setLocked(event.target.checked)}
      >
        Lock view
      </Checkbox>
      <RadioGroup
        label="Assets view"
        disabled={locked}
        value={view}
        onChange={setView}
        options={[
          { value: "chart", label: "Chart" },
          { value: "list", label: "List" },
        ]}
      />
    </div>
  );
}
