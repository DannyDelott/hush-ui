import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2 text-sm">
      API key expiry
      <Select defaultValue="" required>
        <option value="" disabled>
          Choose an expiry
        </option>
        <option value="30">30 days</option>
        <option value="90">90 days</option>
        <option value="365">1 year</option>
        <option value="never" disabled>
          Never expires
        </option>
      </Select>
    </label>
  );
}
