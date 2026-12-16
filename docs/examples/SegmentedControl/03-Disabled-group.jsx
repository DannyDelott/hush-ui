import React, { useState } from "react";
import { SegmentedControl } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [interval, setIntervalValue] = useState("daily");
  return (
    <div className="grid justify-items-center gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock schedule
      </label>
      <SegmentedControl
        label="Schedule"
        disabled={locked}
        value={interval}
        onChange={setIntervalValue}
        options={[
          { value: "daily", label: "Daily" },
          { value: "weekly", label: "Weekly" },
        ]}
      />
    </div>
  );
}
