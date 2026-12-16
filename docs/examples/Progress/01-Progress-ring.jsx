import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Progress label="Confirmations" value={3} max={4} variant="ring" />
      <span>3 of 4 confirmations</span>
    </div>
  );
}
