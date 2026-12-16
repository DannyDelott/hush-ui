import React from "react";
import { Toast } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid gap-2">
      <Toast tone="success">File uploaded</Toast>
      <Toast tone="warning">Storage almost full</Toast>
      <Toast tone="error">Upload failed</Toast>
    </div>
  );
}
