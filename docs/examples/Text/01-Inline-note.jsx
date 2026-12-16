import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" className="max-w-xs">
      Export activity{" "}
      <Text as="small" variant="note" muted>
        (CSV format)
      </Text>
    </Text>
  );
}
