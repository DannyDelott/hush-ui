import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid gap-2">
      <Text variant="label">Monthly statement</Text>
      <Text variant="caption" muted>
        January 1–31, 2026
      </Text>
    </div>
  );
}
