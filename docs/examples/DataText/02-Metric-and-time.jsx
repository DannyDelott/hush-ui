import React from "react";
import { DataText, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid justify-items-start gap-1">
      <DataText className="text-sh-muted">1 ALEO =</DataText>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText variant="metric">0.1642</DataText>
        <Text variant="label" muted>
          USDCx
        </Text>
      </div>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText className="text-sh-success">+0.0021 USDCx</DataText>
        <DataText variant="compact" className="text-sh-muted">
          Dec 16, 2:32 PM
        </DataText>
      </div>
    </div>
  );
}
