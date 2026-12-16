import React, { useState } from "react";
import {
  Address,
  AssetLabel,
  Button,
  Dialog,
  Spinner,
} from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setPending(false);
          setOpen(true);
        }}
      >
        Review transfer
      </Button>
      <Dialog
        title={pending ? "Awaiting wallet approval" : "Review transfer"}
        variant="sheet"
        transitionKey={pending ? "approval" : "review"}
        open={open}
        onOpenChange={setOpen}
      >
        <Dialog.Body>
          <div className="grid gap-4">
            <p className="text-sm text-[var(--sh-muted)]">
              Ethereum → Arbitrum
            </p>
            <div className="grid gap-1">
              {["From", "To"].map((side) => (
                <div
                  key={side}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[var(--sh-panel)] p-3"
                >
                  <div className="grid gap-1">
                    <span className="text-xs text-[var(--sh-muted)]">
                      {side}
                    </span>
                    <strong className="text-xl tabular-nums">25.00</strong>
                  </div>
                  <AssetLabel symbol="USDC" src={usdc} />
                </div>
              ))}
            </div>
            {pending ? (
              <div role="status" className="flex items-center gap-2">
                <Spinner label="Pending" /> Simulated wallet request
              </div>
            ) : (
              <dl className="grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--sh-edge)] pb-4 text-sm">
                <dt className="text-[var(--sh-muted)]">Estimated fee</dt>
                <dd className="text-right tabular-nums">0.0001 ETH</dd>
                <dt className="text-[var(--sh-muted)]">Recipient</dt>
                <dd>
                  <Address value="0x1234567890abcdef1234567890abcdef12345678" />
                </dd>
              </dl>
            )}
          </div>
        </Dialog.Body>
        {!pending && (
          <Dialog.Footer>
            <Button className="w-full" onClick={() => setPending(true)}>
              Simulate wallet request
            </Button>
          </Dialog.Footer>
        )}
      </Dialog>
    </>
  );
}
