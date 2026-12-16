import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>View details</Button>
      <Dialog title="Account details" open={open} onOpenChange={setOpen}>
        <div className="flex justify-between gap-4">
          <span>Network</span>
          <strong>Ethereum</strong>
        </div>
      </Dialog>
    </>
  );
}
