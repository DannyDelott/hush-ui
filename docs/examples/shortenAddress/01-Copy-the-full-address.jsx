import React, { useRef, useState } from "react";
import { IconButton, Input, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const field = useRef(null);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("Address copied.");
    } catch {
      field.current.select();
      setMessage("Copy the selected address manually.");
    }
  }

  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex items-center gap-2">
        <Input ref={field} readOnly aria-label="Full address" value={address}
          className="min-w-0 flex-1 font-mono" onFocus={event=>event.target.select()} />
        <IconButton aria-label="Copy full address" variant="secondary" onClick={copy}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <rect x="8" y="8" width="13" height="13" rx="3"/>
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
          </svg>
        </IconButton>
      </div>
      <output className="text-sm text-[var(--sh-muted)]">{message || shortenAddress(address)}</output>
    </div>
  );
}
