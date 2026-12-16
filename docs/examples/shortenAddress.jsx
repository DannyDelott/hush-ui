import React from "react";
import { Wallet } from "lucide-react";
import { shortenAddress } from "../../src/format.ts";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-xl border border-sh-tint bg-sh-edge px-2.5 text-xs text-sh-action">
      <Wallet size={18} aria-hidden="true" />
      Wallet · <bdi title={address}>{shortenAddress(address, 8, 4)}</bdi>
    </span>
  );
}
