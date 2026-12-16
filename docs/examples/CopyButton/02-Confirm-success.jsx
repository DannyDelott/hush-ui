import React, { useState } from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const [copied, setCopied] = useState(false);
  const link = "https://swap.example.com/invite/TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-2 text-xs text-sh-muted">
      <output>{copied ? "Invite link copied" : "Invite link"}</output>
      <div className="flex min-w-0 items-center gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2">
        <code className="flex-1 truncate">{link}</code>
        <CopyButton
          label="Copy invite link"
          value={link}
          onCopy={() => setCopied(true)}
        />
      </div>
    </div>
  );
}
