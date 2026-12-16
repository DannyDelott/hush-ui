import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" className="max-w-xs">
      Withdrawal address{" "}
      <Text as="small" variant="note" muted>
        (different from your connected wallet)
      </Text>
    </Text>
  );
}
