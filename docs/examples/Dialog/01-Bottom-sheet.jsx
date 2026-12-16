import React, { useState } from "react";
import { Button, Dialog } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState("USD");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Currency · {unit}</Button>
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
    </>
  );
}
