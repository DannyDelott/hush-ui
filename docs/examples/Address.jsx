import React from "react";
import { Address } from "../../src/index.tsx";

export default function Example() {
  return (
    <Address
      className="relative min-h-11 w-full max-w-96 justify-between gap-[calc(.75*var(--sh-unit))] rounded-[20px] border border-sh-edge bg-sh-text/[.02] p-2.5 text-sm text-sh-action transition-colors hover:border-sh-text/[.16] hover:bg-sh-text/[.04] [&_button]:min-h-0 [&_button]:min-w-0 [&_button]:after:absolute [&_button]:after:inset-0"
      value={"0x1234567890abcdef1234567890abcdef12345678"}
    />
  );
}
