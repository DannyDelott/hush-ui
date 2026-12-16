import React, { useState } from "react";
import { Button, Dialog } from "../../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(3);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button onClick={() => setCount(count + 1)}>Add one · {count}</Button>
      <Button
        variant="secondary"
        disabled={!count}
        onClick={() => setOpen(true)}
      >
        Reset
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="Reset the count?">
        <Dialog.Body>The count will return to zero.</Dialog.Body>
        <Dialog.Footer>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setCount(0);
              setOpen(false);
            }}
          >
            Confirm
          </Button>
        </Dialog.Footer>
      </Dialog>
    </div>
  );
}
