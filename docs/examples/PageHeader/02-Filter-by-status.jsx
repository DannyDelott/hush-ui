import React, { useState } from "react";
import { PageHeader, Chip } from "../../../src/index.tsx";

export default function Example() {
  const [active, setActive] = useState(false);
  return (
    <div className="w-full">
      <PageHeader
        title="Liquidity Positions"
        description={active ? "Active positions" : "All positions"}
        actions={
          <Chip pressed={active} onPressedChange={setActive}>
            Active only
          </Chip>
        }
      />
    </div>
  );
}
