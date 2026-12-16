import React, { useEffect, useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 2000);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <Button disabled={busy} aria-busy={busy} onClick={() => setBusy(true)}>
      <svg
        aria-hidden="true"
        className={busy ? "motion-safe:animate-spin" : ""}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M14 8a6 6 0 1 1-2-4.5L14 5m0-4v4h-4" />
      </svg>
      {busy ? "Refreshing…" : "Refresh"}
    </Button>
  );
}
