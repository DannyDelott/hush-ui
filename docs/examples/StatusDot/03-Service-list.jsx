import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3">
      <dt>Search</dt>
      <dd>
        <StatusDot label="Online" tone="success" />
      </dd>
      <dt>Reports</dt>
      <dd>
        <StatusDot label="Delayed" tone="warning" />
      </dd>
      <dt>Exports</dt>
      <dd>
        <StatusDot label="Offline" tone="error" />
      </dd>
    </dl>
  );
}
