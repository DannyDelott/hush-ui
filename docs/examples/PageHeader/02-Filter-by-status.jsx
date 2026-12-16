import React, { useState } from "react";
import { PageHeader, Chip } from "../../../src/index.tsx";

export default function Example() {
  const [active, setActive] = useState(false);
  return (
    <div className="w-full">
      <PageHeader
        title="Projects"
        description={active ? "Active projects" : "All projects"}
        actions={
          <Chip pressed={active} onPressedChange={setActive}>
            Active only
          </Chip>
        }
      />
    </div>
  );
}
