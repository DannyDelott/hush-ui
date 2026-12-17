import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex w-full max-w-[446px]">
        <Button size="xl" fullWidth onClick={() => setOpen(true)}>
          Connect Wallet
        </Button>
      </div>
      <Dialog title="Connect wallet" open={open} onOpenChange={setOpen}>
        <p role="status">No wallet detected.</p>
        <Button fullWidth className="mt-4" onClick={() => setOpen(false)}>
          Close
        </Button>
      </Dialog>
    </>
  );
}
