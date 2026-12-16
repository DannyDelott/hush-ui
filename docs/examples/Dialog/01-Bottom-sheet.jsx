import React, { useState } from "react";
import { Button, Dialog } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState("USD");
  return (
    <div className="grid justify-items-center gap-2">
      <Button onClick={() => setOpen(true)}>Currency · {unit}</Button>
      <span className="text-center text-sm text-[var(--sh-muted)]">
        Below 800px, this opens as a bottom sheet.
      </span>
      <Dialog
        title="Display currency"
        variant="sheet"
        open={open}
        onOpenChange={setOpen}
      >
        <div className="grid gap-2">
          {["USD", "EUR", "JPY"].map((code) => (
            <Button
              key={code}
              aria-pressed={unit === code}
              variant={unit === code ? "primary" : "secondary"}
              onClick={() => {
                setUnit(code);
                setOpen(false);
              }}
            >
              {code}
            </Button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
