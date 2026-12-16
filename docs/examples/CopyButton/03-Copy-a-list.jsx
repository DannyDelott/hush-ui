import React from "react";
import { Address, CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const ids = [
    "at1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42",
    "at1zvg78mqeyydg87rfwdcm8wr0u4y5yl94dprr97yn9lcc07l2qagqxr5cj2",
  ];
  return (
    <div className="grid w-full max-w-80 gap-2 border-y border-sh-edge py-3">
      <div className="flex items-center justify-between text-xs text-sh-muted">
        Transaction IDs
        <CopyButton label="Copy all transaction IDs" value={ids.join("\n")} />
      </div>
      <ul className="grid gap-2 text-sm">
        {ids.map((id, index) => (
          <li key={id} className="flex items-center justify-between gap-2">
            <Address value={id} head={12} tail={8} copyable={false} />
            <CopyButton label={`Copy transaction ID ${index + 1}`} value={id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
