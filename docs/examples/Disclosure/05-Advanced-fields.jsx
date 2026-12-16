import React from "react";
import { Disclosure, Input } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      variant="inline"
      summary="Advanced addresses"
      className="max-w-sm"
    >
      <label className="grid gap-2">
        Recipient address
        <Input placeholder="Enter an address" />
      </label>
    </Disclosure>
  );
}
