import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Destination
      <Select>
        <optgroup label="Europe">
          <option>Lisbon</option>
          <option>Paris</option>
        </optgroup>
        <optgroup label="Asia">
          <option>Seoul</option>
          <option>Tokyo</option>
        </optgroup>
      </Select>
    </label>
  );
}
