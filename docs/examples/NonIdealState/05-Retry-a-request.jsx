import React, { useState } from "react";
import { FileWarning } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return failed ? (
    <NonIdealState
      icon={<FileWarning strokeWidth={1.5} />}
      role="alert"
      title="Report unavailable"
      description="We could not load the report. Try again."
      action={<Button onClick={() => setFailed(false)}>Try again</Button>}
    />
  ) : (
    <output>Report loaded</output>
  );
}
