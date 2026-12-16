import React, { useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-sm">
      <Button
        size="xl"
        className="w-full"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide details" : "View details"}
      </Button>
      {open && (
        <div className="mt-4 flex justify-between px-3 text-sm">
          <span>Network</span>
          <strong>Ethereum</strong>
        </div>
      )}
    </div>
  );
}
