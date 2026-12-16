import React from "react";
import { Select } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="flex flex-wrap items-center gap-2 text-xs">
      Window
      <Select defaultValue="24h">
        <option value="24h">Last 24 hours</option>
        <option value="season">Current season</option>
      </Select>
    </label>
  );
}
