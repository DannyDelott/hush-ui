import React, { useState } from "react";
import { Spinner, Button } from "../../../src/index.tsx";
export default function Example() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button aria-busy={busy} disabled={busy} onClick={() => setBusy(true)}>
        {busy && <Spinner size="sm" label="In progress" />} Export
      </Button>
      {busy && (
        <Button variant="ghost" onClick={() => setBusy(false)}>
          Cancel
        </Button>
      )}
    </div>
  );
}
