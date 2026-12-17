import React from "react";
import { DataText, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid justify-items-start gap-1">
      <DataText tone="muted">1 ALEO =</DataText>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText variant="metric">0.1642</DataText>
        <Text variant="label" muted>
          USDCx
        </Text>
      </div>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText tone="success">+0.0021 USDCx</DataText>
        <DataText variant="compact" tone="muted">
          Dec 16, 2:32 PM
        </DataText>
      </div>
    </div>
  );
}
