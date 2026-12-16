import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid gap-1">
      <Text variant="label">ETH / USDCx</Text>
      <Text variant="caption" muted>
        #43f2…9b88
      </Text>
    </div>
  );
}
