import React, { useState } from "react";
import { Alert, Button } from "../../../src/index.tsx";
export default function Example() {
  const [saved, setSaved] = useState(false);
  return saved ? (
    <Alert tone="success">Draft saved.</Alert>
  ) : (
    <Alert
      tone="error"
      title="Could not save"
      action={
        <Button size="md" onClick={() => setSaved(true)}>
          Retry
        </Button>
      }
    >
      Your changes are still here.
    </Alert>
  );
}
