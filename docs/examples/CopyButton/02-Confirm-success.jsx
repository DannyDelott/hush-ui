import React, { useState } from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const [copied, setCopied] = useState(false);
  const reference = "REF-90281";
  return (
    <div className="grid justify-items-center gap-2">
      <div className="flex items-center">
        <code>{reference}</code>
        <CopyButton
          label="Copy reference"
          value={reference}
          onCopy={() => setCopied(true)}
        />
      </div>
      <output>
        {copied ? "Reference copied" : "Copy the reference for support"}
      </output>
    </div>
  );
}
