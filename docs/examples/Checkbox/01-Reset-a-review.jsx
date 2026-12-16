import React, { useState } from "react";
import { Address, Button, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-96 gap-2 text-sm">
      <p className="text-sh-warning">
        Withdrawals go to this address instead of your connected wallet:
      </p>
      <div className="grid min-w-0 gap-2 rounded-xl border border-sh-edge bg-sh-panel p-3">
        <span className="text-xs text-sh-muted">Withdrawal Address</span>
        <Address value={address} head={address.length} />
      </div>
      <Checkbox
        checked={ready}
        onChange={(event) => setReady(event.target.checked)}
      >
        I understand that withdrawals go to this address
      </Checkbox>
      <Button disabled={!ready} onClick={() => setReady(false)}>
        Reset review
      </Button>
    </div>
  );
}
