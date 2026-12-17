import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        size="xl"
        className="w-full max-w-[446px] px-[18px] py-[13px] active:transform-[scale(.99)]"
        onClick={() => setOpen(true)}
      >
        Connect Wallet
      </Button>
      <Dialog title="Connect wallet" open={open} onOpenChange={setOpen}>
        <p role="status">No wallet detected.</p>
        <Button className="mt-4 w-full" onClick={() => setOpen(false)}>
          Close
        </Button>
      </Dialog>
    </>
  );
}
