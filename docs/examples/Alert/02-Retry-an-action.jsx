import React, { useState } from "react";
import { Alert, Button } from "../../../src/index.tsx";

export default function Example() {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <Alert tone="success">Balances updated.</Alert>
  ) : (
    <Alert
      tone="error"
      action={
        <Button variant="ghost" size="sm" onClick={() => setLoaded(true)}>
          Retry
        </Button>
      }
    >
      <span className="text-sh-label">Your balances could not be read.</span>
    </Alert>
  );
}
