import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [stage, setStage] = useState("progress");
  const [details, setDetails] = useState(false);
  if (stage === "idle")
    return <Button onClick={() => setStage("progress")}>Start export</Button>;
  const done = stage === "success";
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Toast
        tone={stage}
        duration={done ? 5000 : undefined}
        onDismiss={() => {
          setStage("idle");
          setDetails(false);
        }}
        details={
          <button
            type="button"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            Details
          </button>
        }
      >
        {done ? "Export complete" : "Export in progress"}
      </Toast>
      {details && <p>File: monthly-report.csv</p>}
      {!done && (
        <Button variant="secondary" onClick={() => setStage("success")}>
          Simulate completion
        </Button>
      )}
    </div>
  );
}
