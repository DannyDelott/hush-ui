import React, { useState } from "react";
import { Shield } from "lucide-react";
import { Address, Button, NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  const [connected, setConnected] = useState(false);
  return connected ? (
    <div className="grid justify-items-center gap-3">
      <Address value="0x1234567890abcdef1234567890abcdef12345678" />
      <Button variant="secondary" onClick={() => setConnected(false)}>
        Disconnect
      </Button>
    </div>
  ) : (
    <NonIdealState
      icon={<Shield strokeWidth={1.5} />}
      title="Connect to see your positions"
      description="View your assets, liquidity positions, history, and pending claims."
      action={
        <Button onClick={() => setConnected(true)}>Connect demo wallet</Button>
      }
    />
  );
}
