import React from "react";
import { CopyButton } from "../../src/index.tsx";

export default function Example() {
  const code = "TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-2">
      <span className="text-xs text-sh-muted">Your Referral Code</span>
      <div className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2">
        <code className="text-sm text-sh-strong">{code}</code>
        <CopyButton value={code} label="Copy invitation code" />
      </div>
    </div>
  );
}
