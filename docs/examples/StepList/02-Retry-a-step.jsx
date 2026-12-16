import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return (
    <StepList
      steps={[
        { label: "Prepare file", status: "complete", detail: "report.csv" },
        {
          label: "Upload file",
          status: failed ? "error" : "complete",
          detail: failed ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFailed(false)}
            >
              Retry upload
            </Button>
          ) : (
            "Uploaded"
          ),
        },
        { label: "Verify file", status: failed ? "upcoming" : "current" },
      ]}
    />
  );
}
