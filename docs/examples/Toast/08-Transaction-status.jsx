import React, { useState } from "react";
import { Button, Dialog, StepList, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  if (!visible)
    return <Button onClick={() => setVisible(true)}>Show transaction</Button>;
  return (
    <>
      <Toast
        tone="progress"
        onDismiss={() => setVisible(false)}
        details={
          <button type="button" onClick={() => setOpen(true)}>
            Details
          </button>
        }
      >
        Sending 25 USDC
      </Toast>
      <Dialog
        title="Transfer of 25 USDC"
        open={open}
        onOpenChange={setOpen}
        variant="sheet"
      >
        <Dialog.Body>
          <StepList
            steps={[
              { label: "Wallet approval", status: "complete" },
              {
                label: "Network confirmation",
                status: "current",
                detail: "You can close this window and check back later.",
              },
            ]}
          />
        </Dialog.Body>
      </Dialog>
    </>
  );
}
