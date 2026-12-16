import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Connect wallet</Button>
      <Dialog title="Connect wallet" open={open} onOpenChange={setOpen}>
        <p role="status">No wallet detected.</p>
        <Button className="mt-4 w-full" onClick={() => setOpen(false)}>
          Close
        </Button>
      </Dialog>
    </>
  );
}
