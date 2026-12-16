import React, { useState } from "react";
import { PageHeader, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [view, setView] = useState("list");
  return (
    <div className="w-full">
      <PageHeader
        title="Files"
        description={view === "list" ? "List view" : "Grid view"}
        actions={
          <RadioGroup
            label="File view"
            options={[
              { value: "list", label: "List" },
              { value: "grid", label: "Grid" },
            ]}
            value={view}
            onChange={setView}
          />
        }
      />
    </div>
  );
}
