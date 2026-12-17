import React from "react";
import { CopyButton, Text } from "../../src/index.tsx";

export default function Example() {
  const code = "TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-[calc(.5*var(--sh-unit))]">
      <Text variant="caption" muted>
        Your Referral Code
      </Text>
      <CopyButton variant="field" value={code} label="Copy invitation code" />
    </div>
  );
}
