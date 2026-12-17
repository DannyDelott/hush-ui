import React from "react";
import { CopyButton } from "../../src/index.tsx";

export default function Example() {
  const code = "TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-[calc(.5*var(--sh-unit))]">
      <span className="text-[calc(.75*var(--sh-unit))] leading-[1.35] text-sh-muted">
        Your Referral Code
      </span>
      <div className="flex min-h-[calc(2.75*var(--sh-unit))] items-center justify-between gap-[calc(.75*var(--sh-unit))] rounded-[20px] border border-sh-edge bg-sh-text/[.02] p-[calc(.75*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] leading-normal text-sh-strong [&_.sh-copy]:text-inherit [&_button:hover]:opacity-70">
        <code className="font-[family-name:var(--sh-mono,var(--sh-default-mono))]">
          {code}
        </code>
        <CopyButton value={code} label="Copy invitation code" />
      </div>
    </div>
  );
}
