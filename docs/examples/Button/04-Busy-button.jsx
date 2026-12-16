import React, { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 2000);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <Button
      className="min-h-12 w-full max-w-sm"
      disabled={busy}
      aria-busy={busy}
      onClick={() => setBusy(true)}
    >
      {busy && (
        <LoaderCircle
          aria-hidden="true"
          className="motion-safe:animate-spin"
          size={16}
        />
      )}
      {busy ? "Waiting for wallet" : "Try again"}
    </Button>
  );
}
