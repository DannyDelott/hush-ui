import React from "react";
import { Alert } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Alert tone="success">The export is complete.</Alert>
      <Alert tone="warning">Your session expires soon.</Alert>
      <Alert tone="error">The upload failed.</Alert>
    </div>
  );
}
