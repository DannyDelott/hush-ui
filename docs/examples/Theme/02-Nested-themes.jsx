import React from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Theme
      mode="dark"
      className="w-full max-w-sm rounded-3xl border border-[var(--sh-edge)] p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <strong>Receipt</strong>
        <span className="text-sm text-[var(--sh-muted)]">#1024</span>
      </div>
      <Theme mode="light" className="rounded-2xl p-5">
        <div className="text-sm text-[var(--sh-muted)]">Amount received</div>
        <div className="mt-1 text-2xl font-semibold">250 USDC</div>
      </Theme>
    </Theme>
  );
}
