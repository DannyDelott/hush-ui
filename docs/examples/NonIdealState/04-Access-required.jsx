import React, { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  const [requested, setRequested] = useState(false);
  return (
    <NonIdealState
      icon={<LockKeyhole strokeWidth={1.5} />}
      title={requested ? "Access requested" : "Access required"}
      description={
        requested
          ? "You will receive a reply by email."
          : "Ask the owner for permission to view this report."
      }
      action={
        !requested ? (
          <Button onClick={() => setRequested(true)}>Request access</Button>
        ) : null
      }
    />
  );
}
