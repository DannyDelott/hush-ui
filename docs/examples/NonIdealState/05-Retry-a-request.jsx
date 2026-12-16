import React, { useState } from "react";
import { FileWarning } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return failed ? (
    <NonIdealState
      icon={<FileWarning strokeWidth={1.5} />}
      role="alert"
      title="This view could not be loaded."
      description="Your wallet and transaction state have not changed. Try loading the current view again."
      action={<Button onClick={() => setFailed(false)}>Try again</Button>}
    />
  ) : (
    <output>View loaded</output>
  );
}
