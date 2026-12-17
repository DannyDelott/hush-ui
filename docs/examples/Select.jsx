import React from "react";
import { Select } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="text-[calc(0.75*var(--sh-unit))] leading-[1.35]">
      Window{" "}
      <Select defaultValue="24h">
        <option value="24h">Last 24 hours</option>
        <option value="season">Current season</option>
      </Select>
    </label>
  );
}
