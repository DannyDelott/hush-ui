import React, { useEffect, useState } from "react";
import { Button, Spinner } from "../../../src/index.tsx";

export default function Example() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 2000);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <div className="flex w-full max-w-sm">
      <Button
        size="xl"
        fullWidth
        disabled={busy}
        aria-busy={busy}
        onClick={() => setBusy(true)}
      >
        {busy && <Spinner size="sm" label="In progress" />}
        {busy ? "Waiting for wallet" : "Try again"}
      </Button>
    </div>
  );
}
