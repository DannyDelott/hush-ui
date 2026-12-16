import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <span>Preparing files…</span>
      <Progress label="File preparation" />
    </div>
  );
}
