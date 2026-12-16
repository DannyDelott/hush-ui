import React from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Website"
        leading="https://"
        placeholder="example.com"
        inputMode="url"
        hint="Enter the domain without the protocol."
      />
    </div>
  );
}
