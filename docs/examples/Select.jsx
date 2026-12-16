import React from "react";
import { Select } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Language
      <Select defaultValue="en">
        <option value="en">English</option>
        <option value="fr">French</option>
        <option value="es">Spanish</option>
      </Select>
    </label>
  );
}
