import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <StatusDot label="Idle" />
      <StatusDot label="Available" tone="success" />
      <StatusDot label="Delayed" tone="warning" />
      <StatusDot label="Offline" tone="error" />
    </div>
  );
}
