import React, { useState } from "react";
import { NonIdealState, Button } from "../../../src/index.tsx";
export default function Example() {
  const [created, setCreated] = useState(false);
  return created ? (
    <div className="flex items-center gap-3">
      My list
      <Button variant="ghost" onClick={() => setCreated(false)}>
        Remove
      </Button>
    </div>
  ) : (
    <NonIdealState
      variant="compact"
      title="No lists"
      action={<Button onClick={() => setCreated(true)}>Create a list</Button>}
      description="Organize your favorite assets."
    />
  );
}
