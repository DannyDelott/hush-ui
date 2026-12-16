import React, { useState } from "react";
import { SegmentedControl } from "../../../src/index.tsx";

export default function Example() {
  const [format, setFormat] = useState("csv");
  return (
    <div className="grid justify-items-center gap-3">
      <SegmentedControl
        label="Export format"
        value={format}
        onChange={setFormat}
        options={[
          { value: "csv", label: "CSV" },
          { value: "json", label: "JSON" },
          { value: "pdf", label: "PDF", disabled: true },
        ]}
      />
      <small className="text-[var(--sh-muted)]">
        PDF export is unavailable.
      </small>
    </div>
  );
}
