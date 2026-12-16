import React from "react";
import { Address, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-80 gap-2 text-sm">
      <div className="grid min-w-0 gap-2 rounded-xl border border-[var(--sh-edge)] bg-[var(--sh-panel)] p-3">
        <span className="text-xs text-[var(--sh-muted)]">
          Withdrawal Address
        </span>
        <Address value={address} head={address.length} />
      </div>
      <Checkbox>I understand that withdrawals go to this address</Checkbox>
    </div>
  );
}
