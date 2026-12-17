import React from "react";
import { TriangleAlert } from "lucide-react";
import { Alert, Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <Alert tone="error" className="rounded-3xl border-sh-edge bg-sh-panel">
      <Text
        as="p"
        className="flex items-start gap-[calc(.75*var(--sh-unit))] text-sh-label"
      >
        <TriangleAlert
          size={16}
          className="mt-[calc(.125*var(--sh-unit))] shrink-0 text-sh-error"
          aria-hidden="true"
        />
        This list is incomplete. The wallet could not read two positions.
      </Text>
    </Alert>
  );
}
