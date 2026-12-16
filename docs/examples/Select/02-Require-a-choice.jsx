import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Delivery method
      <Select defaultValue="" required>
        <option value="" disabled>
          Choose a method
        </option>
        <option>Standard</option>
        <option>Express</option>
        <option disabled>Pickup unavailable</option>
      </Select>
    </label>
  );
}
