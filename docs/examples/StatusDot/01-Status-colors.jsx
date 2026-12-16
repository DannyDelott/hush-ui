import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <StatusDot label="Not submitted" />
      <StatusDot label="Confirmed" tone="success" />
      <StatusDot label="Pending" tone="warning" />
      <StatusDot label="Failed" tone="error" />
    </div>
  );
}
