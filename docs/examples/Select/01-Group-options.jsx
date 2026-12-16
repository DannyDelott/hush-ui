import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2 text-xs">
      Snapshot
      <Select>
        <option>Latest ranks</option>
        <optgroup label="Current season">
          <option>2026-01-15 00:00 UTC</option>
          <option>2026-01-14 00:00 UTC</option>
        </optgroup>
        <optgroup label="Previous season">
          <option>2025-12-31 00:00 UTC</option>
          <option>2025-12-30 00:00 UTC</option>
        </optgroup>
      </Select>
    </label>
  );
}
