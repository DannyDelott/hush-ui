import React from "react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const changes = [125n, -72n, 0n];
  return (
    <ul className="grid gap-2 text-right">
      {changes.map((change) => (
        <li key={String(change)}>
          <FormattedNumber
            value={change}
            decimals={2}
            prefix={change > 0n ? "+" : ""}
            suffix="%"
          />
        </li>
      ))}
    </ul>
  );
}
