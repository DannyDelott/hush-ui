import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [stage, setStage] = useState("progress");
  const [details, setDetails] = useState(false);
  if (stage === "idle")
    return <Button onClick={() => setStage("progress")}>Start swap</Button>;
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
        {done ? "Received 2,500 USDCx" : "Swapping ETH → USDCx"}
      </Toast>
      {details && <p>Sold 1.25 ETH</p>}
      {!done && (
        <Button variant="secondary" onClick={() => setStage("success")}>
          Simulate completion
        </Button>
      )}
    </div>
  );
}
