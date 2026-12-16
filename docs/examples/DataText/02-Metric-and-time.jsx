import React from "react";
import { DataText, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid justify-items-start gap-2">
      <Text variant="caption" muted>
        Daily volume
      </Text>
      <DataText variant="metric">$1,287,934.50</DataText>
      <DataText variant="compact">As of 14:32 UTC</DataText>
    </div>
  );
}
