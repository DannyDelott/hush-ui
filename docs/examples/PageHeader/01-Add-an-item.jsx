import React, { useState } from "react";
import { PageHeader, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(2);
  return (
    <div className="w-full">
      <PageHeader
        title="Notes"
        description={count + " notes"}
        actions={<Button onClick={() => setCount(count + 1)}>Add note</Button>}
      />
    </div>
  );
}
