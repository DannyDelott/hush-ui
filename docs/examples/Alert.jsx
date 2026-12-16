import React from "react";
import { TriangleAlert } from "lucide-react";
import { Alert } from "../../src/index.tsx";

export default function Example() {
  return (
    <Alert tone="error">
      <span className="flex items-start gap-3 text-sh-label">
        <TriangleAlert
          size={16}
          className="mt-0.5 shrink-0 text-sh-error"
          aria-hidden="true"
        />
        This list is incomplete. The wallet could not read two positions.
      </span>
    </Alert>
  );
}
