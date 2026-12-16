import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const [status, setStatus] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  const Icon = status === "copied" ? Check : Copy;
  return (
    <div className="grid w-full max-w-72 gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label={
          status === "copied" ? "Wallet address copied" : "Copy wallet address"
        }
        className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-panel px-3 text-sm text-sh-action transition-colors hover:border-sh-tint hover:bg-sh-edge"
      >
        <bdi className="font-mono" title={address}>
          {shortenAddress(address, 10, 8)}
        </bdi>
        <Icon size={12} aria-hidden="true" />
      </button>
      {status === "manual" && (
        <label className="grid gap-2 text-sm text-sh-muted">
          Copy the selected address manually.
          <input
            readOnly
            autoFocus
            value={address}
            onFocus={(event) => event.target.select()}
            className="min-w-0 font-mono text-sh-strong"
          />
        </label>
      )}
    </div>
  );
}
