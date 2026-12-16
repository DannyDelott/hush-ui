import React from "react";
import { Field } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Display name"
        hint="This name appears on your profile."
        placeholder="Your name"
        autoComplete="nickname"
      />
    </div>
  );
}
