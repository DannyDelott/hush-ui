import React, { useState } from "react";
import { Accordion, Button, Dialog, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review transfer</Button>
      <Dialog title="Review transfer" open={open} onOpenChange={setOpen}>
        <Dialog.Body>
          <p className="text-2xl tabular-nums">125.00 USDC</p>
          <Accordion multiple>
            <Disclosure
              variant="receipt"
              summary="Transfer details"
              meta="10:25 UTC"
            >
              <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right">
                <dt>You receive</dt>
                <dd>124.98 USDC</dd>
                <dt>Network fee</dt>
                <dd>0.02 USDC</dd>
              </dl>
            </Disclosure>
            <Disclosure
              variant="receipt"
              summary="Original swap"
              meta="10:20 UTC"
            >
              <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right">
                <dt>Sold</dt>
                <dd>0.05 ETH</dd>
                <dt>Bought</dt>
                <dd>125 USDC</dd>
                <dt>Confirmed</dt>
                <dd>5 min ago</dd>
              </dl>
            </Disclosure>
          </Accordion>
        </Dialog.Body>
        <Dialog.Footer>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </Dialog.Footer>
      </Dialog>
    </>
  );
}
