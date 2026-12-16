import React, { useState } from "react";
import { Alert } from "../../../src/index.tsx";

export default function Example() {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <Alert tone="success">Balances updated.</Alert>
  ) : (
    <Alert
      tone="error"
      action={
        <button
          type="button"
          className="cursor-pointer text-sh-strong underline underline-offset-4"
          onClick={() => setLoaded(true)}
        >
          Retry
        </button>
      }
    >
      <span className="text-sh-label">Your balances could not be read.</span>
    </Alert>
  );
}
