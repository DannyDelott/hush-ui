import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [stage, setStage] = useState("idle");
  const [details, setDetails] = useState(false);
  if (stage === "idle")
    return <Button onClick={() => setStage("error")}>Simulate failure</Button>;
  const failed = stage === "error";
  return (
    <div className="grid w-full gap-3">
      <Toast
        tone={stage}
        onDismiss={() => {
          setStage("idle");
          setDetails(false);
        }}
        action={
          failed ? (
            <button
              type="button"
              onClick={() => {
                setDetails(false);
                setStage("progress");
              }}
            >
              Retry
            </button>
          ) : null
        }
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
        {failed ? "Could not save the draft." : "Saving the draft"}
      </Toast>
      {details && (
        <p>
          {failed
            ? "The connection closed before the upload finished."
            : "The app will keep the local draft until the upload finishes."}
        </p>
      )}
    </div>
  );
}
