import React, { useState } from "react";
import { ChevronDown, LogOut, Wallet } from "lucide-react";
import { Address, Button, ExternalLink, Popover } from "../../../src/index.tsx";

export default function Example() {
  const [connected, setConnected] = useState(true);
  const account = "0x1234567890abcdef1234567890abcdef12345678";
  if (!connected)
    return <Button onClick={() => setConnected(true)}>Connect Wallet</Button>;
  return (
    <Popover
      trigger={
        <span className="flex items-center gap-1.5 text-xs">
          <Wallet size={18} aria-hidden="true" />
          Ethereum · <Address value={account} copyable={false} />
          <ChevronDown size={11} aria-hidden="true" />
        </span>
      }
    >
      <div className="grid text-sm">
        <Address value={account} />
        <ExternalLink
          className="min-h-11"
          href={"https://etherscan.io/address/" + account}
        >
          View on explorer
        </ExternalLink>
        <button
          type="button"
          className="flex min-h-11 cursor-pointer items-center gap-2 text-sh-error"
          onClick={() => setConnected(false)}
        >
          <LogOut size={12} aria-hidden="true" /> Disconnect
        </button>
      </div>
    </Popover>
  );
}
